"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Play, CheckCircle, XCircle, Loader2 } from "lucide-react"

interface TripControlsProps {
  trip: any
}

export function TripControls({ trip }: TripControlsProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [tracking, setTracking] = useState(false)
  const router = useRouter()

  const startTrip = async () => {
    setLoading(true)
    setError("")

    try {
      const supabase = getSupabaseBrowserClient()

      // Get current location
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject)
      })

      // Update trip status
      const { error: tripError } = await supabase
        .from("trips")
        .update({
          status: "started",
          started_at: new Date().toISOString(),
          current_lat: position.coords.latitude,
          current_lng: position.coords.longitude,
        })
        .eq("id", trip.id)

      if (tripError) throw tripError

      // Update load status
      const { error: loadError } = await supabase.from("loads").update({ status: "in_transit" }).eq("id", trip.load_id)

      if (loadError) throw loadError

      // Start tracking
      setTracking(true)
      startLocationTracking()

      router.refresh()
    } catch (err: any) {
      setError(err.message || "Erro ao iniciar viagem")
    } finally {
      setLoading(false)
    }
  }

  const completeTrip = async () => {
    setLoading(true)
    setError("")

    try {
      const supabase = getSupabaseBrowserClient()

      // Update trip status
      const { error: tripError } = await supabase
        .from("trips")
        .update({
          status: "completed",
          completed_at: new Date().toISOString(),
        })
        .eq("id", trip.id)

      if (tripError) throw tripError

      // Update load status
      const { error: loadError } = await supabase.from("loads").update({ status: "delivered" }).eq("id", trip.load_id)

      if (loadError) throw loadError

      setTracking(false)
      router.push("/driver/my-trips")
    } catch (err: any) {
      setError(err.message || "Erro ao finalizar viagem")
    } finally {
      setLoading(false)
    }
  }

  const cancelTrip = async () => {
    if (!confirm("Tem certeza que deseja cancelar esta viagem?")) return

    setLoading(true)
    setError("")

    try {
      const supabase = getSupabaseBrowserClient()

      // Update trip status
      const { error: tripError } = await supabase.from("trips").update({ status: "cancelled" }).eq("id", trip.id)

      if (tripError) throw tripError

      // Update load status back to pending
      const { error: loadError } = await supabase
        .from("loads")
        .update({
          status: "pending",
          assigned_driver_id: null,
        })
        .eq("id", trip.load_id)

      if (loadError) throw loadError

      setTracking(false)
      router.push("/driver/my-trips")
    } catch (err: any) {
      setError(err.message || "Erro ao cancelar viagem")
    } finally {
      setLoading(false)
    }
  }

  const startLocationTracking = () => {
    if (!navigator.geolocation) return

    const watchId = navigator.geolocation.watchPosition(
      async (position) => {
        const supabase = getSupabaseBrowserClient()

        // Update current location
        await supabase
          .from("trips")
          .update({
            current_lat: position.coords.latitude,
            current_lng: position.coords.longitude,
          })
          .eq("id", trip.id)

        // Add tracking point
        await supabase.from("tracking_points").insert({
          trip_id: trip.id,
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
      },
      (error) => {
        console.error("[v0] Location tracking error:", error)
      },
      {
        enableHighAccuracy: true,
        maximumAge: 30000,
        timeout: 27000,
      },
    )

    // Store watchId to clear later
    return () => navigator.geolocation.clearWatch(watchId)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Controles da Viagem</CardTitle>
        <CardDescription>Gerencie o status da sua viagem</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && <p className="text-sm text-destructive">{error}</p>}

        {trip.status === "pending" && (
          <div className="space-y-3">
            <Button onClick={startTrip} disabled={loading} className="w-full" size="lg">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Iniciando...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-5 w-5" />
                  Iniciar Viagem
                </>
              )}
            </Button>
            <Button onClick={cancelTrip} disabled={loading} variant="outline" className="w-full bg-transparent">
              <XCircle className="mr-2 h-4 w-4" />
              Cancelar Viagem
            </Button>
          </div>
        )}

        {trip.status === "started" && (
          <div className="space-y-3">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 text-center">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Viagem em Andamento</p>
              <p className="text-xs text-muted-foreground mt-1">Sua localização está sendo rastreada</p>
            </div>
            <Button onClick={completeTrip} disabled={loading} className="w-full" size="lg">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Finalizando...
                </>
              ) : (
                <>
                  <CheckCircle className="mr-2 h-5 w-5" />
                  Finalizar Entrega
                </>
              )}
            </Button>
          </div>
        )}

        {trip.status === "completed" && (
          <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 text-center">
            <CheckCircle className="h-8 w-8 mx-auto text-green-600 dark:text-green-400 mb-2" />
            <p className="text-sm font-medium text-green-600 dark:text-green-400">Viagem Concluída</p>
            <p className="text-xs text-muted-foreground mt-1">Entrega realizada com sucesso</p>
          </div>
        )}

        {trip.status === "cancelled" && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-center">
            <XCircle className="h-8 w-8 mx-auto text-red-600 dark:text-red-400 mb-2" />
            <p className="text-sm font-medium text-red-600 dark:text-red-400">Viagem Cancelada</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
