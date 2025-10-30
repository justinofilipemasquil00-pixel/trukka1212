import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Weight, DollarSign } from "lucide-react"
import Link from "next/link"

interface LoadsListProps {
  userId: string
}

const statusColors = {
  pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  assigned: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  in_transit: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  delivered: "bg-green-500/10 text-green-500 border-green-500/20",
  cancelled: "bg-red-500/10 text-red-500 border-red-500/20",
}

const statusLabels = {
  pending: "Pendente",
  assigned: "Atribuída",
  in_transit: "Em Trânsito",
  delivered: "Entregue",
  cancelled: "Cancelada",
}

export async function LoadsList({ userId }: LoadsListProps) {
  const supabase = await getSupabaseServerClient()

  const { data: loads } = await supabase
    .from("loads")
    .select("*")
    .eq("cargo_owner_id", userId)
    .order("created_at", { ascending: false })
    .limit(10)

  if (!loads || loads.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground mb-4">Você ainda não cadastrou nenhuma carga</p>
          <Button asChild>
            <Link href="/cargo-owner/loads/new">Cadastrar Primeira Carga</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-4">
      {loads.map((load) => (
        <Card key={load.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">{load.title}</CardTitle>
                <CardDescription className="mt-1">{load.description}</CardDescription>
              </div>
              <Badge className={statusColors[load.status as keyof typeof statusColors]}>
                {statusLabels[load.status as keyof typeof statusLabels]}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium">Origem</p>
                  <p className="text-muted-foreground">{load.pickup_location}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium">Destino</p>
                  <p className="text-muted-foreground">{load.delivery_location}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Weight className="h-4 w-4" />
                <span>{load.weight_kg} kg</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{new Date(load.pickup_date).toLocaleDateString("pt-BR")}</span>
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                <span>R$ {load.price.toLocaleString("pt-BR")}</span>
              </div>
            </div>

            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href={`/cargo-owner/loads/${load.id}`}>
                {load.status === "in_transit" ? "Rastrear Carga" : "Ver Detalhes"}
              </Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
