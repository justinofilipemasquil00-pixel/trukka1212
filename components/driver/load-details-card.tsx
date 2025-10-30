import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Weight, DollarSign, User, Phone, Mail, Package } from "lucide-react"

interface LoadDetailsCardProps {
  load: any
}

const statusColors = {
  pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  assigned: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  in_transit: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  delivered: "bg-green-500/10 text-green-500 border-green-500/20",
  cancelled: "bg-red-500/10 text-red-500 border-red-500/20",
}

const statusLabels = {
  pending: "Disponível",
  assigned: "Atribuída",
  in_transit: "Em Trânsito",
  delivered: "Entregue",
  cancelled: "Cancelada",
}

export function LoadDetailsCard({ load }: LoadDetailsCardProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{load.title}</CardTitle>
              <CardDescription className="mt-2">{load.description}</CardDescription>
            </div>
            <Badge className={statusColors[load.status as keyof typeof statusColors]}>
              {statusLabels[load.status as keyof typeof statusLabels]}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Package className="h-4 w-4" />
              Detalhes da Carga
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Tipo de Carga</p>
                <p className="font-medium">{load.cargo_type}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Peso</p>
                <p className="font-medium flex items-center gap-1">
                  <Weight className="h-4 w-4" />
                  {load.weight_kg} kg
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Rota
            </h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <div className="w-0.5 h-full bg-border" />
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-sm font-medium mb-1">Coleta</p>
                  <p className="text-sm text-muted-foreground">{load.pickup_location}</p>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(load.pickup_date).toLocaleString("pt-BR")}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium mb-1">Entrega</p>
                  <p className="text-sm text-muted-foreground">{load.delivery_location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold">Valor do Frete</span>
              <span className="text-2xl font-bold text-primary flex items-center gap-1">
                <DollarSign className="h-6 w-6" />
                R$ {load.price.toLocaleString("pt-BR")}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Informações do Contratante</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{load.users?.full_name}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">{load.users?.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">{load.users?.email}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
