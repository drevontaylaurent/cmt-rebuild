import { VehicleCard } from './vehicle-card'
import { AddVehicleForm } from './add-vehicle-form'

type Vehicle = {
  id: string
  nickname: string
  year: number | null
  make: string | null
  model: string | null
}

export function GarageDashboard({ vehicles }: { vehicles: Vehicle[] }) {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold">Garage</h1>
        <p className="text-sm text-muted-foreground">Your vehicles and builds</p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {vehicles.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No vehicles yet. Add one below.
          </p>
        ) : (
          vehicles.map((v) => <VehicleCard key={v.id} vehicle={v} />)
        )}
      </section>

      <section className="mt-10 max-w-md">
        <h2 className="mb-3 text-lg font-medium">Add Vehicle</h2>
        <AddVehicleForm />
      </section>
    </main>
  )
}
