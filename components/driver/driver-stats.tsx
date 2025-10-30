import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, TrendingUp, Star, DollarSign } from "lucide-react"

interface DriverStatsProps {
  userId: string
}

export async function DriverStats({ userId }: DriverStatsProps) {
  const supabase = await getSupabaseServerClient()

  // Get driver profile
  const { data: driver } = await supabase.from("truck_drivers").select("id").eq("user_id", userId).single()

  if (!driver) {
    return null
  }

  // Get trip statistics
  const { data: trips } = await supabase.from("trips").select("status").eq("driver_id", driver.id)

  const { data: ratings } = await supabase.from("ratings").select("rating").eq("reviewee_id", userId)

  const stats = {
    totalTrips: trips?.length || 0,
    completedTrips: trips?.filter((t) => t.status === "completed").length || 0,
    activeTrips: trips?.filter((t) => t.status === "started").length || 0,
    averageRating: ratings?.length
      ? (ratings.reduce((acc, r) => acc + r.rating, 0) / ratings.length).toFixed(1)
      : "0.0",
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total de Viagens</CardTitle>
          <Package className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalTrips}</div>
          <p className="text-xs text-muted-foreground">Todas as viagens</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Concluídas</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.completedTrips}</div>
          <p className="text-xs text-muted-foreground">Entregas finalizadas</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Em Andamento</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.activeTrips}</div>
          <p className="text-xs text-muted-foreground">Viagens ativas</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Avaliação</CardTitle>
          <Star className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.averageRating}</div>
          <p className="text-xs text-muted-foreground">Média de {ratings?.length || 0} avaliações</p>
        </CardContent>
      </Card>
    </div>
  )
}
