import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Diagnostic } from '@/actions/diagnostics'

export function DiagnosticCard({ diagnostic }: { diagnostic: Diagnostic }) {
  return (
    <Card className="transition hover:bg-muted/50">
      <CardHeader>
        <CardTitle className="text-base">{diagnostic.code}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        <div className="flex flex-wrap gap-2">
          <span>{diagnostic.severity}</span>
          <span>• {diagnostic.resolved ? 'Resolved' : 'Open'}</span>
          {diagnostic.notes && <span>• {diagnostic.notes}</span>}
        </div>
      </CardContent>
    </Card>
  )
}
