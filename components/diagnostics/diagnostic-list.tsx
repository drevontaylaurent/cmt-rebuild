import { DiagnosticCard } from './diagnostic-card'
import { AddDiagnosticForm } from './add-diagnostic-form'
import type { Diagnostic } from '@/actions/diagnostics'

export function DiagnosticList({ vehicleId, diagnostics }: { vehicleId: string; diagnostics: Diagnostic[] }) {
  const open = diagnostics.filter((d) => !d.resolved).length
  return (
    <section className="mt-12">
      <h2 className="mb-3 text-lg font-medium">Diagnostics (OBD)</h2>
      <p className="mb-4 text-sm text-muted-foreground">
        {diagnostics.length} record{diagnostics.length === 1 ? '' : 's'} • {open} open
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {diagnostics.length === 0 ? (
          <p className="text-sm text-muted-foreground">No diagnostics yet. Add one below.</p>
        ) : (
          diagnostics.map((d) => <DiagnosticCard key={d.id} diagnostic={d} />)
        )}
      </div>
      <div className="mt-6 max-w-2xl">
        <AddDiagnosticForm vehicleId={vehicleId} />
      </div>
    </section>
  )
}
