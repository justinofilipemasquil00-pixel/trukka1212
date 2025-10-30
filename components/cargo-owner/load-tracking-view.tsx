"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Weight, DollarSign, User, Phone, Mail, Truck, Navigation } from "lucide-react"
import Link from "next/link"
import { PaymentButton } from "@/components/payments/payment-button"

interface LoadTrackingViewProps {
  load: any
  trackingPoints: any[]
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
  assigned: "Motorista Atribuído",
  in_transit: "Em Trânsito",
  delivered: "Entregue",
  cancelled: "Cancelada",
}

export function LoadTrackingView({ load, trackingPoints }: LoadTrackingViewProps) {
  const trip = load.trips?.[0]
  const driver = load.truck_drivers

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">{load.title}</h1>
          <p className="text-muted-foreground">{load.description}</p>
        </div>
        <Badge className={statusColors[load.status as keyof typeof statusColors]}>
          {statusLabels[load.status as keyof typeof statusLabels]}
        </Badge>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Map */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Rastreamento em Tempo Real
                </CardTitle>
                {load.status === "in_transit" && (
                  <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                    <Navigation className="h-3 w-3 mr-1" />
                    Rastreando
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-muted rounded-lg overflow-hidden" style={{ height: "400px" }}>
                <div className="w-full h-full flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950" />
                  <div className="relative z-10 text-center space-y-4">
                    <MapPin className="h-16 w-16 mx-auto text-primary" />
                    <div>
                      <p className="font-semibold mb-2">Mapa de Rastreamento GPS</p>
                      <p className="text-sm text-muted-foreground max-w-md">
                        Acompanhe a localização da sua carga em tempo real
                      </p>
                    </div>

                    {trip?.current_lat && trip?.current_lng && (
                      <div className="bg-card border rounded-lg p-3 text-sm">
                        <p className="font-medium mb-1">Última Localização:</p>
                        <p className="text-muted-foreground">
                          Lat: {trip.current_lat.toFixed(6)}, Lng: {trip.current_lng.toFixed(6)}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-col gap-2 text-sm">
                      <div className="flex items-center gap-2 justify-center">
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <span>Origem: {load.pickup_location}</span>
                      </div>
                      <div className="flex items-center gap-2 justify-center">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <span>Destino: {load.delivery_location}</span>
                      </div>
                      {trackingPoints.length > 0 && (
                        <div className="flex items-center gap-2 justify-center">
                          <div className="w-3 h-3 rounded-full bg-blue-500" />
                          <span>{trackingPoints.length} pontos registrados</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Load Details */}
          <Card>
            <CardHeader>
              <CardTitle>Detalhes da Carga</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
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
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Data de Coleta</p>
                  <p className="font-medium flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(load.pickup_date).toLocaleString("pt-BR")}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Valor</p>
                  <p className="font-medium flex items-center gap-1 text-primary">
                    <DollarSign className="h-4 w-4" />
                    R$ {load.price.toLocaleString("pt-BR")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Driver Info */}
          {driver && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Motorista
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{driver.users?.full_name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{driver.users?.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{driver.users?.email}</span>
                </div>
                <div className="pt-4 border-t space-y-2">
                  <div>
                    <p className="text-sm text-muted-foreground">Veículo</p>
                    <p className="font-medium">{driver.truck_type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Placa</p>
                    <p className="font-medium">{driver.truck_plate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {load.status === "delivered" && trip && <PaymentButton tripId={trip.id} amount={load.price} />}

          {/* Trip Timeline */}
          {trip && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Status da Viagem</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {trip.started_at && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Iniciada em</p>
                    <p className="font-medium text-sm">{new Date(trip.started_at).toLocaleString("pt-BR")}</p>
                  </div>
                )}
                {trip.completed_at && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Concluída em</p>
                    <p className="font-medium text-sm">{new Date(trip.completed_at).toLocaleString("pt-BR")}</p>
                  </div>
                )}
                {!trip.started_at && <p className="text-sm text-muted-foreground">Aguardando início da viagem</p>}
              </CardContent>
            </Card>
          )}

          <Button asChild variant="outline" className="w-full bg-transparent">
            <Link href="/cargo-owner/dashboard">Voltar ao Dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
