'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export type Diagnostic = {
  id: string
  vehicle_id: string
  user_id: string
  code: string
  severity: string
  resolved: boolean
  notes: string | null
  created_at: string
}

export async function getDiagnosticsForVehicle(vehicleId: string): Promise<
  { success: true; data: Diagnostic[] } | { success: false; error: string }
> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Not authenticated' }

  const { data, error } = await supabase
    .from('diagnostics')
    .select('*')
    .eq('user_id', user.id)
    .eq('vehicle_id', vehicleId)
    .order('created_at', { ascending: false })

  if (error) return { success: false, error: error.message }
  return { success: true, data: (data ?? []) as Diagnostic[] }
}

export async function addDiagnostic(vehicleId: string, formData: FormData): Promise<
  { success: true } | { success: false; error: string }
> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Not authenticated' }

  const code = String(formData.get('code') || '').trim().toUpperCase()
  if (!code) return { success: false, error: 'Code is required' }

  const severity = String(formData.get('severity') || 'low').trim()
  const resolved = formData.get('resolved') === 'on'
  const notes = String(formData.get('notes') || '').trim() || null

  const { error } = await supabase.from('diagnostics').insert({
    user_id: user.id,
    vehicle_id: vehicleId,
    code,
    severity,
    resolved,
    notes,
  })

  if (error) return { success: false, error: error.message }

  revalidatePath(`/protected/garage/${vehicleId}`)
  return { success: true }
}
