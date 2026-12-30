'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export type Phase = {
  id: string
  vehicle_id: string
  user_id: string
  name: string
  status: string
  sort_order: number
  created_at: string
}

export async function getPhasesForVehicle(vehicleId: string): Promise<
  { success: true; data: Phase[] } | { success: false; error: string }
> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Not authenticated' }

  const { data, error } = await supabase
    .from('phases')
    .select('*')
    .eq('user_id', user.id)
    .eq('vehicle_id', vehicleId)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })

  if (error) return { success: false, error: error.message }
  return { success: true, data: (data ?? []) as Phase[] }
}

export async function addPhase(vehicleId: string, formData: FormData): Promise<
  { success: true } | { success: false; error: string }
> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Not authenticated' }

  const name = String(formData.get('name') || '').trim()
  if (!name) return { success: false, error: 'Phase name is required' }

  const status = String(formData.get('status') || 'planned').trim() || 'planned'
  const sortRaw = formData.get('sort_order')
  const sort_order = sortRaw ? Number(sortRaw) : 0

  const { error } = await supabase.from('phases').insert({
    user_id: user.id,
    vehicle_id: vehicleId,
    name,
    status,
    sort_order,
  })

  if (error) return { success: false, error: error.message }

  revalidatePath(`/protected/garage/${vehicleId}`)
  return { success: true }
}
