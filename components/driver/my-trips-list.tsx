import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, DollarSign } from "lucide-react"
import Link from "next/link"

interface MyTripsListProps {
  driverId: string
}

const statusColors = {
  pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  started: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  completed: "bg-green-500/10 text-green-500 border-green-500/20",
  cancelled: "bg-red-500/10 text-red-500 border-red-500/20",
}

const statusLabels = {
  pending: "Pendente",
  started: "Em Andamento",
  completed: "Concluída",
  cancelled: "Cancelada",
}

export async function MyTripsList({ driverId }: MyTripsListProps) {
  const supabase = await getSupabaseServerClient()

  const { data: trips } = await supabase
    .from("trips")
    .select(
      `
      *,
      loads (
        title,
        pickup_location,
        delivery_location,
        pickup_date,
        price,
        weight_kg
      )
    `,
    )
    .eq("driver_id", driverId)
    .order("created_at", { ascending: false })

  if (!trips || trips.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground mb-4">Você ainda não tem viagens</p>
          <Button asChild>
            <Link href="/driver/available-loads">Buscar Cargas Disponíveis</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-4">
      {trips.map((trip) => (
        <Card key={trip.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">{trip.loads?.title}</CardTitle>
                <CardDescription className="mt-1">
                  {trip.loads?.weight_kg} kg • {new Date(trip.loads?.pickup_date).toLocaleDateString("pt-BR")}
                </CardDescription>
              </div>
              <Badge className={statusColors[trip.status as keyof typeof statusColors]}>
                {statusLabels[trip.status as keyof typeof statusLabels]}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium">Origem</p>
                  <p className="text-muted-foreground">{trip.loads?.pickup_location}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium">Destino</p>
                  <p className="text-muted-foreground">{trip.loads?.delivery_location}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4 pb-4 border-b">
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{new Date(trip.loads?.pickup_date).toLocaleDateString("pt-BR")}</span>
              </div>
              <div className="flex items-center gap-1 font-semibold">
                <DollarSign className="h-4 w-4" />
                <span>R$ {trip.loads?.price.toLocaleString("pt-BR")}</span>
              </div>
            </div>

            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href={`/driver/trips/${trip.id}`}>Ver Detalhes</Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
