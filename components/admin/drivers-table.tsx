"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Truck, CheckCircle, XCircle, Loader2 } from "lucide-react"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"

interface DriversTableProps {
  drivers: any[]
}

export function DriversTable({ drivers }: DriversTableProps) {
  const [loading, setLoading] = useState<string | null>(null)
  const router = useRouter()

  const toggleVerification = async (driverId: string, currentStatus: boolean) => {
    setLoading(driverId)

    try {
      const supabase = getSupabaseBrowserClient()

      const { error } = await supabase.from("truck_drivers").update({ is_verified: !currentStatus }).eq("id", driverId)

      if (error) throw error

      router.refresh()
    } catch (error) {
      console.error("[v0] Error updating driver verification:", error)
    } finally {
      setLoading(null)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Truck className="h-5 w-5" />
          Todos os Motoristas
        </CardTitle>
        <CardDescription>{drivers.length} motoristas cadastrados no sistema</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Contato</TableHead>
                <TableHead>Veículo</TableHead>
                <TableHead>CNH</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {drivers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                    Nenhum motorista encontrado
                  </TableCell>
                </TableRow>
              ) : (
                drivers.map((driver) => (
                  <TableRow key={driver.id}>
                    <TableCell className="font-medium">{driver.users?.full_name}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>{driver.users?.email}</p>
                        <p className="text-muted-foreground">{driver.users?.phone}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p className="font-medium">{driver.truck_type}</p>
                        <p className="text-muted-foreground">{driver.truck_plate}</p>
                        <p className="text-muted-foreground">{driver.truck_capacity_kg} kg</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>{driver.license_number}</p>
                        <p className="text-muted-foreground">
                          Validade: {new Date(driver.license_expiry).toLocaleDateString("pt-BR")}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <Badge
                          variant={driver.is_verified ? "default" : "secondary"}
                          className="w-fit flex items-center gap-1"
                        >
                          {driver.is_verified ? (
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
                        <Badge variant="secondary" className="w-fit">
                          {driver.is_available ? "Disponível" : "Indisponível"}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant={driver.is_verified ? "outline" : "default"}
                        onClick={() => toggleVerification(driver.id, driver.is_verified)}
                        disabled={loading === driver.id}
                      >
                        {loading === driver.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : driver.is_verified ? (
                          "Remover Verificação"
                        ) : (
                          "Verificar"
                        )}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
