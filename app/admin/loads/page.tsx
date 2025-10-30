import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { LoadsTable } from "@/components/admin/loads-table"

export default async function AdminLoadsPage() {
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

  // Get all loads with user information
  const { data: loads } = await supabase
    .from("loads")
    .select(
      `
      *,
      users:cargo_owner_id (
        full_name
      ),
      truck_drivers:assigned_driver_id (
        users:user_id (
          full_name
        )
      )
    `,
    )
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userRole="admin" />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Gerenciar Cargas</h1>
          <p className="text-muted-foreground">Visualize e monitore todas as cargas da plataforma</p>
        </div>

        <LoadsTable loads={loads || []} />
      </main>
    </div>
  )
}
