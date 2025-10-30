import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Truck, CheckCircle, XCircle } from "lucide-react"
import Link from "next/link"

interface DriverProfileProps {
  profile: any
}

export function DriverProfile({ profile }: DriverProfileProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            Informações do Veículo
          </CardTitle>
          <Button asChild variant="outline" size="sm">
            <Link href="/driver/profile/edit">Editar</Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Tipo de Caminhão</p>
            <p className="font-medium">{profile.truck_type}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Capacidade</p>
            <p className="font-medium">{profile.truck_capacity_kg} kg</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Placa</p>
            <p className="font-medium">{profile.truck_plate}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">CNH</p>
            <p className="font-medium">{profile.license_number}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-4 border-t">
          <Badge variant={profile.is_verified ? "default" : "secondary"} className="flex items-center gap-1">
            {profile.is_verified ? (
              <>
                <CheckCircle className="h-3 w-3" />
                Verificado
              </>
            ) : (
              <>
                <XCircle className="h-3 w-3" />
                Não Verificado
              </>
            )}
          </Badge>
          <Badge variant={profile.is_available ? "default" : "secondary"} className="flex items-center gap-1">
            {profile.is_available ? "Disponível" : "Indisponível"}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
