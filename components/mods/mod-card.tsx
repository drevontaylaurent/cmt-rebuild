import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Mod } from '@/actions/mods'

export function ModCard({ mod }: { mod: Mod }) {
  return (
    <Card className="transition hover:bg-muted/50">
      <CardHeader>
        <CardTitle className="text-base">{mod.name}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        <div className="flex flex-wrap gap-2">
          {mod.category && <span>{mod.category}</span>}
          <span>• {mod.status}</span>
          {mod.cost != null && <span>• ${Number(mod.cost).toFixed(2)}</span>}
        </div>
      </CardContent>
    </Card>
  )
}
