import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { LoadsList } from "@/components/cargo-owner/loads-list"
import { DashboardStats } from "@/components/cargo-owner/dashboard-stats"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"

export default async function CargoOwnerDashboard() {
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Verify user is cargo owner
  const { data: userData } = await supabase.from("users").select("role").eq("id", user.id).single()

  if (userData?.role !== "cargo_owner") {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userRole="cargo_owner" />
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Gerencie suas cargas e acompanhe entregas</p>
          </div>
          <Button asChild size="lg">
            <Link href="/cargo-owner/loads/new">
              <Plus className="mr-2 h-5 w-5" />
              Nova Carga
            </Link>
          </Button>
        </div>

        <DashboardStats userId={user.id} />

        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-4">Minhas Cargas</h2>
          <LoadsList userId={user.id} />
        </div>
      </main>
    </div>
  )
}
