import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Weight, DollarSign, User, Phone } from "lucide-react"

interface TripDetailsProps {
  trip: any
}

export function TripDetails({ trip }: TripDetailsProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Detalhes da Carga</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Tipo de Carga</p>
            <p className="font-medium">{trip.loads?.cargo_type}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Peso</p>
            <p className="font-medium flex items-center gap-1">
              <Weight className="h-4 w-4" />
              {trip.loads?.weight_kg} kg
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Valor do Frete</p>
            <p className="font-medium flex items-center gap-1 text-primary">
              <DollarSign className="h-4 w-4" />
              R$ {trip.loads?.price.toLocaleString("pt-BR")}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Rota</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <div className="w-0.5 h-full bg-border" />
            </div>
            <div className="flex-1 pb-4">
              <p className="text-sm font-medium mb-1">Coleta</p>
              <p className="text-sm text-muted-foreground">{trip.loads?.pickup_location}</p>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {new Date(trip.loads?.pickup_date).toLocaleString("pt-BR")}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-red-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium mb-1">Entrega</p>
              <p className="text-sm text-muted-foreground">{trip.loads?.delivery_location}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Contato</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">{trip.loads?.users?.full_name}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">{trip.loads?.users?.phone}</span>
          </div>
        </CardContent>
      </Card>

      {trip.started_at && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tempo de Viagem</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-1">Iniciada em</p>
            <p className="font-medium">{new Date(trip.started_at).toLocaleString("pt-BR")}</p>
            {trip.completed_at && (
              <>
                <p className="text-sm text-muted-foreground mb-1 mt-3">Concluída em</p>
                <p className="font-medium">{new Date(trip.completed_at).toLocaleString("pt-BR")}</p>
              </>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
