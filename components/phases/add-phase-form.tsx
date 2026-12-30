'use client'

import { useState } from 'react'
import { addPhase } from '@/actions/phases'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function AddPhaseForm({ vehicleId }: { vehicleId: string }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const form = e.currentTarget
    const formData = new FormData(form)
    const result = await addPhase(vehicleId, formData)
    setLoading(false)
    if (!result.success) { setError(result.error); return }
    form.reset()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-1">
          <Label htmlFor="name">Phase Name</Label>
          <Input id="name" name="name" required placeholder="Phase 1: Bolt-ons" />
        </div>
        <div>
          <Label htmlFor="status">Status</Label>
          <Input id="status" name="status" placeholder="planned" />
        </div>
        <div>
          <Label htmlFor="sort_order">Order</Label>
          <Input id="sort_order" name="sort_order" type="number" placeholder="1" />
        </div>
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Phase'}
      </Button>
    </form>
  )
}
