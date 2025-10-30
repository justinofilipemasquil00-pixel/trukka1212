import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { NewLoadForm } from "@/components/cargo-owner/new-load-form"

export default async function NewLoadPage() {
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userRole="cargo_owner" />
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Cadastrar Nova Carga</h1>
          <p className="text-muted-foreground">Preencha os detalhes da carga para encontrar motoristas disponíveis</p>
        </div>
        <NewLoadForm userId={user.id} />
      </main>
    </div>
  )
}
