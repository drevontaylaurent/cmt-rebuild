import { PhaseCard } from './phase-card'
import { AddPhaseForm } from './add-phase-form'
import type { Phase } from '@/actions/phases'

export function PhaseList({ vehicleId, phases }: { vehicleId: string; phases: Phase[] }) {
  return (
    <section className="mt-12">
      <h2 className="mb-3 text-lg font-medium">Build Phases</h2>
      <p className="mb-4 text-sm text-muted-foreground">
        {phases.length} phase{phases.length === 1 ? '' : 's'}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {phases.length === 0 ? (
          <p className="text-sm text-muted-foreground">No phases yet. Add one below.</p>
        ) : (
          phases.map((p) => <PhaseCard key={p.id} phase={p} />)
        )}
      </div>
      <div className="mt-6 max-w-xl">
        <AddPhaseForm vehicleId={vehicleId} />
      </div>
    </section>
  )
}
