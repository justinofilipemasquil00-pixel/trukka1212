import { redirect, notFound } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { LoadTrackingView } from "@/components/cargo-owner/load-tracking-view"
import { RatingForm } from "@/components/ratings/rating-form"

export default async function LoadTrackingPage({ params }: { params: { id: string } }) {
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Get load details with driver and trip information
  const { data: load } = await supabase
    .from("loads")
    .select(
      `
      *,
      truck_drivers:assigned_driver_id (
        *,
        users:user_id (
          id,
          full_name,
          phone,
          email
        )
      ),
      trips (
        *
      )
    `,
    )
    .eq("id", params.id)
    .eq("cargo_owner_id", user.id)
    .single()

  if (!load) {
    notFound()
  }

  // Get tracking points if trip exists
  let trackingPoints = []
  if (load.trips && load.trips.length > 0) {
    const { data: points } = await supabase
      .from("tracking_points")
      .select("*")
      .eq("trip_id", load.trips[0].id)
      .order("recorded_at", { ascending: true })

    trackingPoints = points || []
  }

  // Check if rating exists
  let hasRated = false
  if (load.trips && load.trips.length > 0 && load.status === "delivered") {
    const { data: existingRating } = await supabase
      .from("ratings")
      .select("id")
      .eq("trip_id", load.trips[0].id)
      .eq("reviewer_id", user.id)
      .single()

    hasRated = !!existingRating
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userRole="cargo_owner" />
      <main className="container mx-auto px-4 py-8">
        <LoadTrackingView load={load} trackingPoints={trackingPoints} />

        {load.status === "delivered" && !hasRated && load.truck_drivers?.users?.id && load.trips?.[0] && (
          <div className="mt-6">
            <RatingForm
              tripId={load.trips[0].id}
              reviewerId={user.id}
              revieweeId={load.truck_drivers.users.id}
              revieweeName={load.truck_drivers.users.full_name}
              userType="cargo_owner"
            />
          </div>
        )}
      </main>
    </div>
  )
}
