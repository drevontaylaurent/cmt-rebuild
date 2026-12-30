'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export type Mod = {
  id: string
  vehicle_id: string
  user_id: string
  name: string
  category: string | null
  status: string
  cost: number | null
  created_at: string
}

export async function getModsForVehicle(vehicleId: string): Promise<
  { success: true; data: Mod[] } | { success: false; error: string }
> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Not authenticated' }

  const { data, error } = await supabase
    .from('mods')
    .select('*')
    .eq('user_id', user.id)
    .eq('vehicle_id', vehicleId)
    .order('created_at', { ascending: false })

  if (error) return { success: false, error: error.message }
  return { success: true, data: (data ?? []) as Mod[] }
}

export async function addMod(vehicleId: string, formData: FormData): Promise<
  { success: true } | { success: false; error: string }
> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Not authenticated' }

  const name = String(formData.get('name') || '').trim()
  if (!name) return { success: false, error: 'Name is required' }

  const category = String(formData.get('category') || '').trim() || null
  const status = String(formData.get('status') || 'planned').trim() || 'planned'

  const costRaw = formData.get('cost')
  const cost = costRaw ? Number(costRaw) : null
  if (cost != null && (isNaN(cost) || cost < 0)) {
    return { success: false, error: 'Invalid cost' }
  }

  const { error } = await supabase.from('mods').insert({
    user_id: user.id,
    vehicle_id: vehicleId,
    name,
    category,
    status,
    cost,
  })

  if (error) return { success: false, error: error.message }

  revalidatePath(`/protected/garage/${vehicleId}`)
  return { success: true }
}
