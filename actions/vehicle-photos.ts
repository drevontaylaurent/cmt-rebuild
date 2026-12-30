'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function uploadVehiclePhoto(vehicleId: string, formData: FormData): Promise<
  { success: true } | { success: false; error: string }
> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Not authenticated' }

  const file = formData.get('photo')
  if (
    !file ||
    typeof file === 'string' ||
    typeof (file as Blob).arrayBuffer !== 'function' ||
    (file as Blob).size === 0
  ) {
    return { success: false, error: 'No file selected' }
  }
  if (file.size > 5 * 1024 * 1024) {
    return { success: false, error: 'File must be under 5MB' }
  }
  if (!file.type.startsWith('image/')) {
    return { success: false, error: 'File must be an image' }
  }

  const ext = file.name.split('.').pop() || 'jpg'
  const path = `${user.id}/${vehicleId}/photo-${Date.now()}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from('vehicle-photos')
    .upload(path, file, { upsert: true, contentType: file.type })

  if (uploadError) return { success: false, error: uploadError.message }

  // Read old path so we can clean it up
  const { data: vehicle } = await supabase
    .from('vehicles')
    .select('photo_path')
    .eq('id', vehicleId)
    .eq('user_id', user.id)
    .single()

  const { error: updateError } = await supabase
    .from('vehicles')
    .update({ photo_path: path })
    .eq('id', vehicleId)
    .eq('user_id', user.id)

  if (updateError) return { success: false, error: updateError.message }

  // Remove the old file if it existed
  if (vehicle?.photo_path) {
    await supabase.storage.from('vehicle-photos').remove([vehicle.photo_path])
  }

  revalidatePath(`/protected/garage/${vehicleId}`)
  revalidatePath('/protected/garage')
  return { success: true }
}

export async function deleteVehiclePhoto(vehicleId: string): Promise<
  { success: true } | { success: false; error: string }
> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Not authenticated' }

  const { data: vehicle } = await supabase
    .from('vehicles')
    .select('photo_path')
    .eq('id', vehicleId)
    .eq('user_id', user.id)
    .single()

  if (vehicle?.photo_path) {
    await supabase.storage.from('vehicle-photos').remove([vehicle.photo_path])
  }

  const { error } = await supabase
    .from('vehicles')
    .update({ photo_path: null })
    .eq('id', vehicleId)
    .eq('user_id', user.id)

  if (error) return { success: false, error: error.message }

  revalidatePath(`/protected/garage/${vehicleId}`)
  revalidatePath('/protected/garage')
  return { success: true }
}
