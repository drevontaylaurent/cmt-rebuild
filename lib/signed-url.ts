import { createClient } from '@/lib/supabase/server'

export async function getSignedPhotoUrl(path: string | null): Promise<string | null> {
  if (!path) return null
  const supabase = await createClient()
  const { data, error } = await supabase.storage
    .from('vehicle-photos')
    .createSignedUrl(path, 60) // 60 seconds
  if (error || !data?.signedUrl) return null
  return data.signedUrl
}
