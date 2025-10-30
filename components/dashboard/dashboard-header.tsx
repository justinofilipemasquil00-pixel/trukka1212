"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Truck, LogOut, User } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"

interface DashboardHeaderProps {
  userRole: "cargo_owner" | "truck_driver" | "admin"
}

export function DashboardHeader({ userRole }: DashboardHeaderProps) {
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = getSupabaseBrowserClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  const dashboardPath = userRole === "cargo_owner" ? "/cargo-owner" : userRole === "truck_driver" ? "/driver" : "/admin"

  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <Truck className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">TRUKKA</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href={`${dashboardPath}/dashboard`}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Dashboard
            </Link>
            {userRole === "cargo_owner" && (
              <>
                <Link
                  href={`${dashboardPath}/loads`}
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Minhas Cargas
                </Link>
                <Link
                  href={`${dashboardPath}/loads/new`}
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Nova Carga
                </Link>
              </>
            )}
            {userRole === "truck_driver" && (
              <>
                <Link
                  href={`${dashboardPath}/available-loads`}
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Cargas Disponíveis
                </Link>
                <Link
                  href={`${dashboardPath}/my-trips`}
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Minhas Viagens
                </Link>
              </>
            )}
            {userRole === "admin" && (
              <>
                <Link
                  href={`${dashboardPath}/users`}
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Usuários
                </Link>
                <Link
                  href={`${dashboardPath}/loads`}
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Cargas
                </Link>
                <Link
                  href={`${dashboardPath}/drivers`}
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Motoristas
                </Link>
              </>
            )}
          </nav>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem asChild>
              <Link href={`${dashboardPath}/profile`}>
                <User className="mr-2 h-4 w-4" />
                Perfil
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} className="text-destructive">
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
