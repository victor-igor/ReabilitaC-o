import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Syringe, MessageCircle } from "lucide-react"

interface Alerta {
  id: string
  tipo: 'vacina' | 'followup' | 'chip'
  titulo: string
  descricao: string
  prioridade: 'alta' | 'media' | 'baixa'
  data: string
}

interface AlertasCardProps {
  alertas: Alerta[]
  loading?: boolean
}

export function AlertasCard({ alertas, loading = false }: AlertasCardProps) {
  if (loading) {
    return (
      <Card className="col-span-1">
        <CardHeader>
          <CardTitle>Alertas</CardTitle>
          <CardDescription>Carregando alertas...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-muted animate-pulse">
                <div className="h-4 w-4 bg-muted-foreground/20 rounded"></div>
                <div className="flex-1 space-y-1">
                  <div className="h-4 w-32 bg-muted-foreground/20 rounded"></div>
                  <div className="h-3 w-24 bg-muted-foreground/10 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  const getIcon = (tipo: string) => {
    switch (tipo) {
      case 'vacina': return <Syringe className="h-4 w-4" />
      case 'followup': return <MessageCircle className="h-4 w-4" />
      case 'chip': return <AlertTriangle className="h-4 w-4" />
      default: return <AlertTriangle className="h-4 w-4" />
    }
  }

  const getPrioridadeColor = (prioridade: string) => {
    switch (prioridade) {
      case 'alta': return 'bg-red-100 text-red-800'
      case 'media': return 'bg-yellow-100 text-yellow-800'
      case 'baixa': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Alertas</CardTitle>
        <CardDescription>{alertas.length} alertas pendentes</CardDescription>
      </CardHeader>
      <CardContent>
        {alertas.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhum alerta pendente</p>
        ) : (
          <div className="space-y-2">
            {alertas.map((alerta) => (
              <div key={alerta.id} className="flex items-center gap-3 p-2 rounded-lg bg-muted">
                <div className="text-muted-foreground">
                  {getIcon(alerta.tipo)}
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium">{alerta.titulo}</p>
                  <p className="text-xs text-muted-foreground">{alerta.descricao}</p>
                </div>
                <Badge className={getPrioridadeColor(alerta.prioridade)}>
                  {alerta.prioridade}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}