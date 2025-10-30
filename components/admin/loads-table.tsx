import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Package, MapPin, DollarSign } from "lucide-react"

interface LoadsTableProps {
  loads: any[]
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
  assigned: "Atribuída",
  in_transit: "Em Trânsito",
  delivered: "Entregue",
  cancelled: "Cancelada",
}

export function LoadsTable({ loads }: LoadsTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          Todas as Cargas
        </CardTitle>
        <CardDescription>{loads.length} cargas cadastradas no sistema</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Título</TableHead>
                <TableHead>Dono da Carga</TableHead>
                <TableHead>Motorista</TableHead>
                <TableHead>Rota</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Data</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loads.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                    Nenhuma carga encontrada
                  </TableCell>
                </TableRow>
              ) : (
                loads.map((load) => (
                  <TableRow key={load.id}>
                    <TableCell className="font-medium">{load.title}</TableCell>
                    <TableCell className="text-sm">{load.users?.full_name}</TableCell>
                    <TableCell className="text-sm">
                      {load.truck_drivers?.users?.full_name || (
                        <span className="text-muted-foreground">Não atribuído</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-start gap-1 text-xs">
                        <MapPin className="h-3 w-3 text-muted-foreground mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-muted-foreground">{load.pickup_location}</p>
                          <p className="text-muted-foreground">→ {load.delivery_location}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm font-medium">
                        <DollarSign className="h-3 w-3" />
                        R$ {load.price.toLocaleString("pt-BR")}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[load.status as keyof typeof statusColors]}>
                        {statusLabels[load.status as keyof typeof statusLabels]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(load.created_at).toLocaleDateString("pt-BR")}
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
