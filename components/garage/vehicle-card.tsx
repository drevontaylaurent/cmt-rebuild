import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type Vehicle = {
  id: string
  nickname: string
  year: number | null
  make: string | null
  model: string | null
}

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const subtitle = [vehicle.year, vehicle.make, vehicle.model]
    .filter(Boolean)
    .join(' ')

  return (
    <Card className="transition hover:bg-muted/50">
      <CardHeader>
        <CardTitle className="text-base">{vehicle.nickname}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        {subtitle || 'No details yet'}
      </CardContent>
    </Card>
  )
}
