import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Weight, DollarSign, User } from "lucide-react"
import Link from "next/link"

interface AvailableLoadsListProps {
  userId: string
}

export async function AvailableLoadsList({ userId }: AvailableLoadsListProps) {
  const supabase = await getSupabaseServerClient()

  // Get available loads (pending status)
  const { data: loads } = await supabase
    .from("loads")
    .select(
      `
      *,
      users:cargo_owner_id (
        full_name,
        phone
      )
    `,
    )
    .eq("status", "pending")
    .order("created_at", { ascending: false })

  if (!loads || loads.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">Não há cargas disponíveis no momento</p>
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
              <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Disponível</Badge>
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
                <span className="font-semibold text-foreground">R$ {load.price.toLocaleString("pt-BR")}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 pb-4 border-b">
              <User className="h-4 w-4" />
              <span>Postado por: {load.users?.full_name}</span>
            </div>

            <Button asChild className="w-full">
              <Link href={`/driver/loads/${load.id}`}>Ver Detalhes e Aceitar</Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
