import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Package, Truck, DollarSign } from "lucide-react"

export async function AdminStats() {
  const supabase = await getSupabaseServerClient()

  // Get user counts
  const { data: users } = await supabase.from("users").select("role")
  const cargoOwners = users?.filter((u) => u.role === "cargo_owner").length || 0
  const drivers = users?.filter((u) => u.role === "truck_driver").length || 0
  const totalUsers = users?.length || 0

  // Get load counts
  const { data: loads } = await supabase.from("loads").select("status, price")
  const totalLoads = loads?.length || 0
  const activeLoads = loads?.filter((l) => l.status === "in_transit").length || 0
  const pendingLoads = loads?.filter((l) => l.status === "pending").length || 0

  // Get trip counts
  const { data: trips } = await supabase.from("trips").select("status")
  const completedTrips = trips?.filter((t) => t.status === "completed").length || 0

  // Calculate total revenue (sum of completed trip prices)
  const { data: completedLoads } = await supabase.from("loads").select("price").eq("status", "delivered")
  const totalRevenue = completedLoads?.reduce((acc, load) => acc + Number(load.price), 0) || 0

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total de Usuários</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalUsers}</div>
          <p className="text-xs text-muted-foreground">
            {cargoOwners} donos de carga • {drivers} motoristas
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Cargas Totais</CardTitle>
          <Package className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalLoads}</div>
          <p className="text-xs text-muted-foreground">
            {activeLoads} em trânsito • {pendingLoads} pendentes
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Viagens Concluídas</CardTitle>
          <Truck className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{completedTrips}</div>
          <p className="text-xs text-muted-foreground">Entregas finalizadas com sucesso</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">R$ {totalRevenue.toLocaleString("pt-BR")}</div>
          <p className="text-xs text-muted-foreground">De cargas entregues</p>
        </CardContent>
      </Card>
    </div>
  )
}
