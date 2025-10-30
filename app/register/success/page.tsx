import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import Link from "next/link"

export default function RegisterSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
          <CardTitle className="text-2xl">Conta Criada com Sucesso!</CardTitle>
          <CardDescription>Enviamos um email de confirmação para você</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground text-center">
            Por favor, verifique sua caixa de entrada e clique no link de confirmação para ativar sua conta.
          </p>
          <Button asChild className="w-full">
            <Link href="/login">Ir para Login</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
