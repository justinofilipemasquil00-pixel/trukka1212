import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { ProfileCard } from "@/components/profile/profile-card"
import { RatingsDisplay } from "@/components/ratings/ratings-display"

export default async function CargoOwnerProfilePage() {
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("users").select("*").eq("id", user.id).single()

  // Get ratings
  const { data: ratings } = await supabase
    .from("ratings")
    .select(
      `
      *,
      reviewer:reviewer_id (
        full_name
      ),
      trips (
        loads (
          title
        )
      )
    `,
    )
    .eq("reviewee_id", user.id)
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userRole="cargo_owner" />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Meu Perfil</h1>
          <p className="text-muted-foreground">Gerencie suas informações e veja suas avaliações</p>
        </div>

        <div className="space-y-6">
          <ProfileCard profile={profile} />
          <RatingsDisplay ratings={ratings || []} />
        </div>
      </main>
    </div>
  )
}
