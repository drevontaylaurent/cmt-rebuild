import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Vehicle }from '@/actions/vehicles'



export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const subtitle = [vehicle.year, vehicle.make, vehicle.model, vehicle.color]
    .filter(Boolean)
    .join(' ')

  return (
    <Link href={`/protected/garage/${vehicle.id}`}>
      <Card className="transition hover:bg-muted/50">
        <CardHeader>
          <CardTitle className="text-base">{vehicle.nickname}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          {subtitle || 'No details yet'}
        </CardContent>
      </Card>
    </Link>  
  )
}
