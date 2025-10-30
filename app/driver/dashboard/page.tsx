import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DriverStats } from "@/components/driver/driver-stats"
import { DriverProfile } from "@/components/driver/driver-profile"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import Link from "next/link"

export default async function DriverDashboard() {
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Verify user is truck driver
  const { data: userData } = await supabase.from("users").select("role").eq("id", user.id).single()

  if (userData?.role !== "truck_driver") {
    redirect("/login")
  }

  // Get or create driver profile
  const { data: driverProfile } = await supabase.from("truck_drivers").select("*").eq("user_id", user.id).single()

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userRole="truck_driver" />
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Encontre cargas e gerencie suas viagens</p>
          </div>
          <Button asChild size="lg">
            <Link href="/driver/available-loads">
              <Search className="mr-2 h-5 w-5" />
              Buscar Cargas
            </Link>
          </Button>
        </div>

        {!driverProfile && (
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 mb-8">
            <p className="text-sm font-medium mb-2">Complete seu perfil para começar</p>
            <p className="text-sm text-muted-foreground mb-4">
              Adicione informações do seu caminhão e documentos para receber propostas de carga
            </p>
            <Button asChild size="sm">
              <Link href="/driver/profile/setup">Completar Perfil</Link>
            </Button>
          </div>
        )}

        <DriverStats userId={user.id} />

        {driverProfile && (
          <div className="mt-8">
            <DriverProfile profile={driverProfile} />
          </div>
        )}
      </main>
    </div>
  )
}
