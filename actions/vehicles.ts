'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export type Vehicle = {
  id: string
  user_id: string
  nickname: string
  year: number | null
  make: string | null
  model: string | null
  color: string | null
  photo_path: string | null
  created_at: string
}

export async function getUserVehicles(): Promise<
  { success: true; data: Vehicle[] } | { success: false; error: string }
> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Not authenticated' }

  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) return { success: false, error: error.message }
  return { success: true, data: (data ?? []) as Vehicle[] }
}

export async function addVehicle(formData: FormData): Promise<
  { success: true } | { success: false; error: string }
> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Not authenticated' }

  const nickname = String(formData.get('nickname') || '').trim()
  if (!nickname) return { success: false, error: 'Nickname is required' }

  const yearRaw = formData.get('year')
  const year = yearRaw ? Number(yearRaw) : null
  if (year && (year < 1900 || year > new Date().getFullYear() + 1)) {
    return { success: false, error: 'Invalid year' }
  }

  const make = String(formData.get('make') || '').trim()
  const model = String(formData.get('model') || '').trim()
  const color = String(formData.get('color') || '').trim()

  const { error } = await supabase.from('vehicles').insert({
    user_id: user.id,
    nickname,
    year,
    make,
    model,
    color,
  })

  if (error) return { success: false, error: error.message }

  revalidatePath('/protected/garage')
  return { success: true }
}

export async function getVehicle(vehicleId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false as const, error: 'Not authenticated' }

  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('id', vehicleId)
    .eq('user_id', user.id)
    .single()

  if (error) return { success: false as const, error: error.message }
  return { success: true as const, data }
}
