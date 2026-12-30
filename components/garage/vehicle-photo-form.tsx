'use client'

import { useState } from 'react'
import { uploadVehiclePhoto } from '@/actions/vehicle-photos'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

export function VehiclePhotoForm({ vehicleId }: { vehicleId: string }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const form = e.currentTarget
    const formData = new FormData(form)
    const result = await uploadVehiclePhoto(vehicleId, formData)
    setLoading(false)
    if (!result.success) { setError(result.error); return }
    form.reset()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <Label htmlFor="photo">Vehicle Photo (under 5MB)</Label>
      <input
        id="photo"
        name="photo"
        type="file"
        accept="image/*"
        required
        className="block w-full text-sm"
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? 'Uploading...' : 'Upload Photo'}
      </Button>
    </form>
  )
}
