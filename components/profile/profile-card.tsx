import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Mail, Phone } from "lucide-react"
import Link from "next/link"

interface ProfileCardProps {
  profile: any
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Informações Pessoais
          </CardTitle>
          <Button asChild variant="outline" size="sm">
            <Link href={`/${profile.role === "cargo_owner" ? "cargo-owner" : "driver"}/profile/edit`}>Editar</Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Nome Completo</p>
          <p className="font-medium">{profile.full_name}</p>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm">{profile.email}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm">{profile.phone}</span>
        </div>
      </CardContent>
    </Card>
  )
}
