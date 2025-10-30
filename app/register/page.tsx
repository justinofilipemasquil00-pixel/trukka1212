import { RegisterForm } from "@/components/auth/register-form"
import { Truck } from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <Truck className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">TRUKKA</span>
          </Link>
          <h1 className="text-2xl font-bold mb-2">Criar Conta</h1>
          <p className="text-muted-foreground">Comece a usar TRUKKA hoje</p>
        </div>
        <RegisterForm />
        <p className="text-center text-sm text-muted-foreground mt-4">
          Já tem uma conta?{" "}
          <Link href="/login" className="text-primary hover:underline font-medium">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  )
}
