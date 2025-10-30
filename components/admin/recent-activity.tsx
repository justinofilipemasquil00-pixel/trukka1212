import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, User } from "lucide-react"

export async function RecentActivity() {
  const supabase = await getSupabaseServerClient()

  // Get recent loads
  const { data: recentLoads } = await supabase
    .from("loads")
    .select(
      `
      *,
      users:cargo_owner_id (
        full_name
      )
    `,
    )
    .order("created_at", { ascending: false })
    .limit(5)

  // Get recent users
  const { data: recentUsers } = await supabase
    .from("users")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5)

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Cargas Recentes
          </CardTitle>
          <CardDescription>Últimas cargas cadastradas no sistema</CardDescription>
        </CardHeader>
        <CardContent>
          {!recentLoads || recentLoads.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">Nenhuma carga cadastrada ainda</p>
          ) : (
            <div className="space-y-4">
              {recentLoads.map((load) => (
                <div key={load.id} className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{load.title}</p>
                    <p className="text-xs text-muted-foreground">
                      Por {load.users?.full_name} • {new Date(load.created_at).toLocaleDateString("pt-BR")}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {load.pickup_location} → {load.delivery_location}
                    </p>
                  </div>
                  <Badge
                    variant="secondary"
                    className={
                      load.status === "pending"
                        ? "bg-yellow-500/10 text-yellow-500"
                        : load.status === "in_transit"
                          ? "bg-blue-500/10 text-blue-500"
                          : load.status === "delivered"
                            ? "bg-green-500/10 text-green-500"
                            : ""
                    }
                  >
                    {load.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Novos Usuários
          </CardTitle>
          <CardDescription>Últimos usuários cadastrados</CardDescription>
        </CardHeader>
        <CardContent>
          {!recentUsers || recentUsers.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">Nenhum usuário cadastrado ainda</p>
          ) : (
            <div className="space-y-4">
              {recentUsers.map((user) => (
                <div key={user.id} className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{user.full_name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Cadastrado em {new Date(user.created_at).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                  <Badge variant="secondary">
                    {user.role === "cargo_owner"
                      ? "Dono de Carga"
                      : user.role === "truck_driver"
                        ? "Motorista"
                        : "Admin"}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
