"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation } from "lucide-react"

interface TripTrackingMapProps {
  trip: any
  trackingPoints: any[]
}

export function TripTrackingMap({ trip, trackingPoints }: TripTrackingMapProps) {
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null)

  useEffect(() => {
    // Get current location from browser
    if (navigator.geolocation && trip.status === "started") {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.error("[v0] Error getting location:", error)
        },
        {
          enableHighAccuracy: true,
          maximumAge: 10000,
          timeout: 5000,
        },
      )

      return () => navigator.geolocation.clearWatch(watchId)
    }
  }, [trip.status])

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Mapa de Rastreamento
          </CardTitle>
          {trip.status === "started" && (
            <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
              <Navigation className="h-3 w-3 mr-1" />
              Rastreando
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="bg-muted rounded-lg overflow-hidden" style={{ height: "400px" }}>
          {/* Map placeholder - In production, integrate with Google Maps or Mapbox */}
          <div className="w-full h-full flex items-center justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950" />
            <div className="relative z-10 text-center space-y-4">
              <MapPin className="h-16 w-16 mx-auto text-primary" />
              <div>
                <p className="font-semibold mb-2">Mapa de Rastreamento GPS</p>
                <p className="text-sm text-muted-foreground max-w-md">
                  Integre com Google Maps ou Mapbox API para visualização em tempo real
                </p>
              </div>

              {currentLocation && (
                <div className="bg-card border rounded-lg p-3 text-sm">
                  <p className="font-medium mb-1">Localização Atual:</p>
                  <p className="text-muted-foreground">
                    Lat: {currentLocation.lat.toFixed(6)}, Lng: {currentLocation.lng.toFixed(6)}
                  </p>
                </div>
              )}

              <div className="flex flex-col gap-2 text-sm">
                <div className="flex items-center gap-2 justify-center">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span>Origem: {trip.loads?.pickup_location}</span>
                </div>
                <div className="flex items-center gap-2 justify-center">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span>Destino: {trip.loads?.delivery_location}</span>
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
  )
}
