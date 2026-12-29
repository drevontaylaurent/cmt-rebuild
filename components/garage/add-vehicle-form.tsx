'use client'

import { useState } from 'react'
import { addVehicle } from '@/actions/vehicles'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function AddVehicleForm() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const form = e.currentTarget
    const formData = new FormData(form)
    const result = await addVehicle(formData)

    setLoading(false)

    if (!result.success) {
      setError(result.error)
      return
    }

    form.reset()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="nickname">Nickname</Label>
        <Input id="nickname" name="nickname" required placeholder="WRX" />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <Label htmlFor="year">Year</Label>
          <Input id="year" name="year" type="number" placeholder="2018" />
        </div>
        <div>
          <Label htmlFor="make">Make</Label>
          <Input id="make" name="make" placeholder="Subaru" />
        </div>
        <div>
          <Label htmlFor="model">Model</Label>
          <Input id="model" name="model" placeholder="WRX" />
        </div>
        <div>
          <Label htmlFor="color">color</Label>
          <Input id="color" name="color" placeholder="Black" />
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <Button type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Vehicle'}
      </Button>
    </form>
  )
}
