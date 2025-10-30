import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { AvailableLoadsList } from "@/components/driver/available-loads-list"

export default async function AvailableLoadsPage() {
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userRole="truck_driver" />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Cargas Disponíveis</h1>
          <p className="text-muted-foreground">Encontre cargas que correspondem ao seu caminhão e rota</p>
        </div>
        <AvailableLoadsList userId={user.id} />
      </main>
    </div>
  )
}
