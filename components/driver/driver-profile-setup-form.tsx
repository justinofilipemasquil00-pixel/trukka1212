"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Loader2 } from "lucide-react"

interface DriverProfileSetupFormProps {
  userId: string
}

export function DriverProfileSetupForm({ userId }: DriverProfileSetupFormProps) {
  const [formData, setFormData] = useState({
    licenseNumber: "",
    licenseExpiry: "",
    truckType: "",
    truckCapacityKg: "",
    truckPlate: "",
    insuranceNumber: "",
    insuranceExpiry: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const supabase = getSupabaseBrowserClient()

      const { error: insertError } = await supabase.from("truck_drivers").insert({
        user_id: userId,
        license_number: formData.licenseNumber,
        license_expiry: formData.licenseExpiry,
        truck_type: formData.truckType,
        truck_capacity_kg: Number.parseFloat(formData.truckCapacityKg),
        truck_plate: formData.truckPlate,
        insurance_number: formData.insuranceNumber,
        insurance_expiry: formData.insuranceExpiry,
        is_verified: false,
        is_available: true,
      })

      if (insertError) throw insertError

      router.push("/driver/dashboard")
    } catch (err: any) {
      setError(err.message || "Erro ao salvar perfil")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Informações do Motorista e Veículo</CardTitle>
        <CardDescription>Preencha todos os campos para começar a receber propostas de carga</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-semibold">Documentação do Motorista</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="licenseNumber">Número da CNH</Label>
                <Input
                  id="licenseNumber"
                  placeholder="12345678900"
                  value={formData.licenseNumber}
                  onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="licenseExpiry">Validade da CNH</Label>
                <Input
                  id="licenseExpiry"
                  type="date"
                  value={formData.licenseExpiry}
                  onChange={(e) => setFormData({ ...formData, licenseExpiry: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Informações do Veículo</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="truckType">Tipo de Caminhão</Label>
                <Input
                  id="truckType"
                  placeholder="Ex: Truck, Carreta, VUC"
                  value={formData.truckType}
                  onChange={(e) => setFormData({ ...formData, truckType: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="truckCapacityKg">Capacidade (kg)</Label>
                <Input
                  id="truckCapacityKg"
                  type="number"
                  placeholder="5000"
                  value={formData.truckCapacityKg}
                  onChange={(e) => setFormData({ ...formData, truckCapacityKg: e.target.value })}
                  required
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="truckPlate">Placa do Veículo</Label>
                <Input
                  id="truckPlate"
                  placeholder="ABC-1234"
                  value={formData.truckPlate}
                  onChange={(e) => setFormData({ ...formData, truckPlate: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Seguro do Veículo</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="insuranceNumber">Número da Apólice</Label>
                <Input
                  id="insuranceNumber"
                  placeholder="123456789"
                  value={formData.insuranceNumber}
                  onChange={(e) => setFormData({ ...formData, insuranceNumber: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="insuranceExpiry">Validade do Seguro</Label>
                <Input
                  id="insuranceExpiry"
                  type="date"
                  value={formData.insuranceExpiry}
                  onChange={(e) => setFormData({ ...formData, insuranceExpiry: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button type="submit" disabled={loading} className="w-full" size="lg">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Salvando...
              </>
            ) : (
              "Salvar Perfil"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
