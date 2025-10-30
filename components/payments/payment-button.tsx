"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Loader2, CheckCircle } from "lucide-react"

interface PaymentButtonProps {
  tripId: string
  amount: number
  onSuccess?: () => void
}

export function PaymentButton({ tripId, amount, onSuccess }: PaymentButtonProps) {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const handlePayment = async () => {
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tripId,
          amount,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Payment failed")
      }

      setSuccess(true)
      if (onSuccess) {
        onSuccess()
      }
    } catch (err: any) {
      setError(err.message || "Erro ao processar pagamento")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <CheckCircle className="h-12 w-12 mx-auto text-green-500" />
            <div>
              <p className="font-semibold">Pagamento Realizado!</p>
              <p className="text-sm text-muted-foreground">O motorista receberá o valor em breve</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pagamento</CardTitle>
        <CardDescription>Realize o pagamento do frete ao motorista</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Valor do Frete</p>
          <p className="text-2xl font-bold flex items-center gap-1">
            <DollarSign className="h-6 w-6" />
            R$ {amount.toLocaleString("pt-BR")}
          </p>
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <Button onClick={handlePayment} disabled={loading} className="w-full" size="lg">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Processando...
            </>
          ) : (
            <>
              <DollarSign className="mr-2 h-5 w-5" />
              Pagar Agora
            </>
          )}
        </Button>

        <p className="text-xs text-muted-foreground text-center">Pagamento seguro processado pela plataforma TRUKKA</p>
      </CardContent>
    </Card>
  )
}
