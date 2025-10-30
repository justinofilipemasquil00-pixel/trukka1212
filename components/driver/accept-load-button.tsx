"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Loader2, CheckCircle } from "lucide-react"

interface AcceptLoadButtonProps {
  loadId: string
  driverId: string
}

export function AcceptLoadButton({ loadId, driverId }: AcceptLoadButtonProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleAccept = async () => {
    setLoading(true)
    setError("")

    try {
      const supabase = getSupabaseBrowserClient()

      // Update load status and assign driver
      const { error: updateError } = await supabase
        .from("loads")
        .update({
          status: "assigned",
          assigned_driver_id: driverId,
        })
        .eq("id", loadId)

      if (updateError) throw updateError

      // Create trip
      const { error: tripError } = await supabase.from("trips").insert({
        load_id: loadId,
        driver_id: driverId,
        status: "pending",
      })

      if (tripError) throw tripError

      router.push("/driver/my-trips")
    } catch (err: any) {
      setError(err.message || "Erro ao aceitar carga")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="mt-6">
      <CardContent className="pt-6">
        {error && <p className="text-sm text-destructive mb-4">{error}</p>}
        <Button onClick={handleAccept} disabled={loading} size="lg" className="w-full">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Aceitando...
            </>
          ) : (
            <>
              <CheckCircle className="mr-2 h-5 w-5" />
              Aceitar Esta Carga
            </>
          )}
        </Button>
        <p className="text-xs text-muted-foreground text-center mt-3">
          Ao aceitar, você se compromete a realizar o transporte conforme os termos acordados
        </p>
      </CardContent>
    </Card>
  )
}
