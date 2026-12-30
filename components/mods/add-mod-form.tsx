'use client'

import { useState } from 'react'
import { addMod } from '@/actions/mods'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function AddModForm({ vehicleId }: { vehicleId: string }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const form = e.currentTarget
    const formData = new FormData(form)
    const result = await addMod(vehicleId, formData)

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
        <Label htmlFor="name">Mod Name</Label>
        <Input id="name" name="name" required placeholder="Cold Air Intake" />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <Label htmlFor="category">Category</Label>
          <Input id="category" name="category" placeholder="Engine" />
        </div>
        <div>
          <Label htmlFor="status">Status</Label>
          <Input id="status" name="status" placeholder="planned" />
        </div>
        <div>
          <Label htmlFor="cost">Cost</Label>
          <Input id="cost" name="cost" type="number" step="0.01" placeholder="299.99" />
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <Button type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Mod'}
      </Button>
    </form>
  )
}
