"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Loader2 } from "lucide-react"

interface NewLoadFormProps {
  userId: string
}

export function NewLoadForm({ userId }: NewLoadFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    cargoType: "",
    weightKg: "",
    pickupLocation: "",
    pickupLat: "",
    pickupLng: "",
    deliveryLocation: "",
    deliveryLat: "",
    deliveryLng: "",
    pickupDate: "",
    price: "",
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

      const { error: insertError } = await supabase.from("loads").insert({
        cargo_owner_id: userId,
        title: formData.title,
        description: formData.description,
        cargo_type: formData.cargoType,
        weight_kg: Number.parseFloat(formData.weightKg),
        pickup_location: formData.pickupLocation,
        pickup_lat: Number.parseFloat(formData.pickupLat) || 0,
        pickup_lng: Number.parseFloat(formData.pickupLng) || 0,
        delivery_location: formData.deliveryLocation,
        delivery_lat: Number.parseFloat(formData.deliveryLat) || 0,
        delivery_lng: Number.parseFloat(formData.deliveryLng) || 0,
        pickup_date: formData.pickupDate,
        price: Number.parseFloat(formData.price),
        status: "pending",
      })

      if (insertError) throw insertError

      router.push("/cargo-owner/dashboard")
    } catch (err: any) {
      setError(err.message || "Erro ao cadastrar carga")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Detalhes da Carga</CardTitle>
        <CardDescription>Forneça informações completas para atrair motoristas qualificados</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Título da Carga</Label>
            <Input
              id="title"
              placeholder="Ex: Transporte de Eletrônicos"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Textarea
              id="description"
              placeholder="Descreva os detalhes da carga, requisitos especiais, etc."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              rows={4}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="cargoType">Tipo de Carga</Label>
              <Input
                id="cargoType"
                placeholder="Ex: Eletrônicos, Alimentos, etc."
                value={formData.cargoType}
                onChange={(e) => setFormData({ ...formData, cargoType: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weightKg">Peso (kg)</Label>
              <Input
                id="weightKg"
                type="number"
                placeholder="1000"
                value={formData.weightKg}
                onChange={(e) => setFormData({ ...formData, weightKg: e.target.value })}
                required
                min="0"
                step="0.01"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Local de Coleta</h3>
            <div className="space-y-2">
              <Label htmlFor="pickupLocation">Endereço de Coleta</Label>
              <Input
                id="pickupLocation"
                placeholder="Rua, Cidade, Estado"
                value={formData.pickupLocation}
                onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                required
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pickupLat">Latitude (opcional)</Label>
                <Input
                  id="pickupLat"
                  type="number"
                  placeholder="-23.550520"
                  value={formData.pickupLat}
                  onChange={(e) => setFormData({ ...formData, pickupLat: e.target.value })}
                  step="any"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pickupLng">Longitude (opcional)</Label>
                <Input
                  id="pickupLng"
                  type="number"
                  placeholder="-46.633308"
                  value={formData.pickupLng}
                  onChange={(e) => setFormData({ ...formData, pickupLng: e.target.value })}
                  step="any"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Local de Entrega</h3>
            <div className="space-y-2">
              <Label htmlFor="deliveryLocation">Endereço de Entrega</Label>
              <Input
                id="deliveryLocation"
                placeholder="Rua, Cidade, Estado"
                value={formData.deliveryLocation}
                onChange={(e) => setFormData({ ...formData, deliveryLocation: e.target.value })}
                required
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="deliveryLat">Latitude (opcional)</Label>
                <Input
                  id="deliveryLat"
                  type="number"
                  placeholder="-22.906847"
                  value={formData.deliveryLat}
                  onChange={(e) => setFormData({ ...formData, deliveryLat: e.target.value })}
                  step="any"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="deliveryLng">Longitude (opcional)</Label>
                <Input
                  id="deliveryLng"
                  type="number"
                  placeholder="-43.172896"
                  value={formData.deliveryLng}
                  onChange={(e) => setFormData({ ...formData, deliveryLng: e.target.value })}
                  step="any"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pickupDate">Data de Coleta</Label>
              <Input
                id="pickupDate"
                type="datetime-local"
                value={formData.pickupDate}
                onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Preço Oferecido (R$)</Label>
              <Input
                id="price"
                type="number"
                placeholder="1500.00"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
                min="0"
                step="0.01"
              />
            </div>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <div className="flex gap-4">
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Cadastrando...
                </>
              ) : (
                "Cadastrar Carga"
              )}
            </Button>
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
