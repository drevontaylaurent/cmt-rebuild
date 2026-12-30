'use client'

import { useState } from 'react'
import { addDiagnostic } from '@/actions/diagnostics'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function AddDiagnosticForm({ vehicleId }: { vehicleId: string }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const form = e.currentTarget
    const formData = new FormData(form)
    const result = await addDiagnostic(vehicleId, formData)
    setLoading(false)
    if (!result.success) { setError(result.error); return }
    form.reset()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        <div>
          <Label htmlFor="code">Code</Label>
          <Input id="code" name="code" required placeholder="P0300" />
        </div>
        <div>
          <Label htmlFor="severity">Severity</Label>
          <Input id="severity" name="severity" placeholder="low | medium | high" />
        </div>
        <div>
          <Label htmlFor="notes">Notes</Label>
          <Input id="notes" name="notes" placeholder="Misfire on cylinder 2" />
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="resolved" /> Resolved
      </label>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Diagnostic'}
      </Button>
    </form>
  )
}
