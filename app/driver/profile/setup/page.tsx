import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DriverProfileSetupForm } from "@/components/driver/driver-profile-setup-form"

export default async function DriverProfileSetupPage() {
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
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Complete seu Perfil</h1>
          <p className="text-muted-foreground">
            Adicione informações do seu caminhão e documentos para começar a receber propostas
          </p>
        </div>
        <DriverProfileSetupForm userId={user.id} />
      </main>
    </div>
  )
}
