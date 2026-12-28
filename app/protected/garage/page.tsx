import { Suspense } from 'react'
import Link from 'next/link'
import { getUserVehicles } from '@/actions/vehicles'
import { GarageDashboard } from '@/components/garage/garage-dashboard'

export default function GaragePage() {
  return (
    <Suspense fallback={<GarageLoading />}>
      <GarageContent />
    </Suspense>
  )
}

async function GarageContent() {
  const result = await getUserVehicles()

  if (!result.success) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <div className="max-w-md text-center">
          <h1 className="text-xl font-semibold">Your garage isn&apos;t available</h1>
          <p className="mt-2 text-sm text-muted-foreground">{result.error}</p>
          <Link href="/auth/login" className="mt-4 inline-block underline">
            Return to sign in
          </Link>
        </div>
      </main>
    )
  }

  return <GarageDashboard vehicles={result.data} />
}

function GarageLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <p className="text-sm text-muted-foreground">Loading your garage...</p>
    </main>
  )
}
