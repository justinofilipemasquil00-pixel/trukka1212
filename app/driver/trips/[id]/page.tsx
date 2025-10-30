import { redirect, notFound } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { TripTrackingMap } from "@/components/tracking/trip-tracking-map"
import { TripControls } from "@/components/tracking/trip-controls"
import { TripDetails } from "@/components/tracking/trip-details"
import { RatingForm } from "@/components/ratings/rating-form"

export default async function TripTrackingPage({ params }: { params: { id: string } }) {
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Get trip details with load information
  const { data: trip } = await supabase
    .from("trips")
    .select(
      `
      *,
      loads (
        *,
        users:cargo_owner_id (
          id,
          full_name,
          phone,
          email
        )
      )
    `,
    )
    .eq("id", params.id)
    .single()

  if (!trip) {
    notFound()
  }

  // Get tracking points
  const { data: trackingPoints } = await supabase
    .from("tracking_points")
    .select("*")
    .eq("trip_id", trip.id)
    .order("recorded_at", { ascending: true })

  // Check if rating exists
  let hasRated = false
  if (trip.status === "completed") {
    const { data: existingRating } = await supabase
      .from("ratings")
      .select("id")
      .eq("trip_id", trip.id)
      .eq("reviewer_id", user.id)
      .single()

    hasRated = !!existingRating
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userRole="truck_driver" />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Rastreamento da Viagem</h1>
          <p className="text-muted-foreground">{trip.loads?.title}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <TripTrackingMap trip={trip} trackingPoints={trackingPoints || []} />
            <TripControls trip={trip} />
          </div>
          <div>
            <TripDetails trip={trip} />
          </div>
        </div>

        {trip.status === "completed" && !hasRated && trip.loads?.users?.id && (
          <div className="mt-6">
            <RatingForm
              tripId={trip.id}
              reviewerId={user.id}
              revieweeId={trip.loads.users.id}
              revieweeName={trip.loads.users.full_name}
              userType="truck_driver"
            />
          </div>
        )}
      </main>
    </div>
  )
}
