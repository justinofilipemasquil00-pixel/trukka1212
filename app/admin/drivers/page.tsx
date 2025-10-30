import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DriversTable } from "@/components/admin/drivers-table"

export default async function AdminDriversPage() {
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Verify user is admin
  const { data: userData } = await supabase.from("users").select("role").eq("id", user.id).single()

  if (userData?.role !== "admin") {
    redirect("/login")
  }

  // Get all drivers with user information
  const { data: drivers } = await supabase
    .from("truck_drivers")
    .select(
      `
      *,
      users:user_id (
        full_name,
        email,
        phone
      )
    `,
    )
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userRole="admin" />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Gerenciar Motoristas</h1>
          <p className="text-muted-foreground">Visualize e verifique motoristas cadastrados</p>
        </div>

        <DriversTable drivers={drivers || []} />
      </main>
    </div>
  )
}
