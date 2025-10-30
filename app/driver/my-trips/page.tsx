import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { MyTripsList } from "@/components/driver/my-trips-list"

export default async function MyTripsPage() {
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Get driver profile
  const { data: driver } = await supabase.from("truck_drivers").select("id").eq("user_id", user.id).single()

  if (!driver) {
    redirect("/driver/profile/setup")
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userRole="truck_driver" />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Minhas Viagens</h1>
          <p className="text-muted-foreground">Acompanhe suas viagens ativas e histórico</p>
        </div>
        <MyTripsList driverId={driver.id} />
      </main>
    </div>
  )
}
