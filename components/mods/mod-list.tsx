import { ModCard } from './mod-card'
import { AddModForm } from './add-mod-form'
import type { Mod } from '@/actions/mods'

export function ModList({ vehicleId, mods }: { vehicleId: string; mods: Mod[] }) {
  const total = mods.reduce((sum, m) => sum + Number(m.cost || 0), 0)
  const installed = mods.filter((m) => m.status.toLowerCase() === 'installed').length
  const progress = mods.length ? Math.round((installed / mods.length) * 100) : 0

  return (
    <main className="mx-auto max-w-4xl p-6">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold">Build / Mods</h1>
        <p className="text-sm text-muted-foreground">
          {mods.length} mod{mods.length === 1 ? '' : 's'} • Total: ${total.toFixed(2)} • {progress}% installed
        </p>
        <div className="mt-2 h-2 w-full max-w-xs rounded bg-muted">
          <div className="h-2 rounded bg-black" style={{ width: `${progress}%` }} />
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mods.length === 0 ? (
          <p className="text-sm text-muted-foreground">No mods yet. Add one below.</p>
        ) : (
          mods.map((m) => <ModCard key={m.id} mod={m} />)
        )}
      </section>

      <section className="mt-10 max-w-md">
        <h2 className="mb-3 text-lg font-medium">Add Mod</h2>
        <AddModForm vehicleId={vehicleId} />
      </section>
    </main>
  )
}
