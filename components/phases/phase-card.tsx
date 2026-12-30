import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Phase } from '@/actions/phases'

export function PhaseCard({ phase }: { phase: Phase }) {
  return (
    <Card className="transition hover:bg-muted/50">
      <CardHeader>
        <CardTitle className="text-base">{phase.name}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        <div className="flex flex-wrap gap-2">
          <span>{phase.status}</span>
          <span>• Order {phase.sort_order}</span>
        </div>
      </CardContent>
    </Card>
  )
}
