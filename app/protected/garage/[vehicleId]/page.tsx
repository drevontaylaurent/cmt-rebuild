import { Suspense } from 'react'
import Link from 'next/link'
import { getModsForVehicle } from '@/actions/mods'
import { ModList } from '@/components/mods/mod-list'

export default function VehicleModsPage(props: {
  params: Promise<{ vehicleId: string }>
}) {
  return (
    <Suspense fallback={<ModsLoading />}>
      <ModsContent params={props.params} />
    </Suspense>
  )
}

async function ModsContent(props: {
  params: Promise<{ vehicleId: string }>
}) {
  const { vehicleId } = await props.params
  const result = await getModsForVehicle(vehicleId)

  if (!result.success) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <div className="max-w-md text-center">
          <h1 className="text-xl font-semibold">Mods aren&apos;t available</h1>
          <p className="mt-2 text-sm text-muted-foreground">{result.error}</p>
          <Link href="/auth/login" className="mt-4 inline-block underline">
            Return to sign in
          </Link>
        </div>
      </main>
    )
  }

  return <ModList vehicleId={vehicleId} mods={result.data} />
}

function ModsLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <p className="text-sm text-muted-foreground">Loading mods...</p>
    </main>
  )
}
