import { redirect, notFound } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { LoadDetailsCard } from "@/components/driver/load-details-card"
import { AcceptLoadButton } from "@/components/driver/accept-load-button"

export default async function LoadDetailsPage({ params }: { params: { id: string } }) {
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Get driver profile
  const { data: driver } = await supabase.from("truck_drivers").select("*").eq("user_id", user.id).single()

  if (!driver) {
    redirect("/driver/profile/setup")
  }

  // Get load details
  const { data: load } = await supabase
    .from("loads")
    .select(
      `
      *,
      users:cargo_owner_id (
        full_name,
        phone,
        email
      )
    `,
    )
    .eq("id", params.id)
    .single()

  if (!load) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userRole="truck_driver" />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <LoadDetailsCard load={load} />
        {load.status === "pending" && <AcceptLoadButton loadId={load.id} driverId={driver.id} />}
      </main>
    </div>
  )
}
