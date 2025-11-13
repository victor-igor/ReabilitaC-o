import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function AdminPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Administração</h1>
        <p className="text-muted-foreground">Painel administrativo do sistema</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/admin/equipe">
          <Card className="hover:shadow-md transition-all duration-200 cursor-pointer">
            <CardHeader>
              <CardTitle>Gerenciamento de Equipe</CardTitle>
              <CardDescription>
                Administrar usuários do sistema, cargos e permissões
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Acessar</Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/comunicacao">
          <Card className="hover:shadow-md transition-all duration-200 cursor-pointer">
            <CardHeader>
              <CardTitle>Gerenciamento de Comunicação</CardTitle>
              <CardDescription>
                Administrar chips WhatsApp e configurações de mensagens
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Acessar</Button>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}