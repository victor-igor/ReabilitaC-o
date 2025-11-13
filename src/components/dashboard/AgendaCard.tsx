import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatTime } from "@/lib/utils"

interface Agendamento {
  id: string
  pet: string
  tutor: string
  horario: string
  tipo: string
  status: 'agendado' | 'confirmado' | 'concluido' | 'cancelado'
}

interface AgendaCardProps {
  agendamentos: Agendamento[]
  loading?: boolean
}

export function AgendaCard({ agendamentos, loading = false }: AgendaCardProps) {
  if (loading) {
    return (
      <Card className="col-span-1">
        <CardHeader>
          <CardTitle>Agenda do Dia</CardTitle>
          <CardDescription>Carregando agendamentos...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-muted animate-pulse">
                <div className="space-y-1">
                  <div className="h-4 w-24 bg-muted-foreground/20 rounded"></div>
                  <div className="h-3 w-32 bg-muted-foreground/10 rounded"></div>
                </div>
                <div className="h-6 w-16 bg-muted-foreground/20 rounded"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmado': return 'bg-green-100 text-green-800'
      case 'agendado': return 'bg-blue-100 text-blue-800'
      case 'concluido': return 'bg-gray-100 text-gray-800'
      case 'cancelado': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Agenda do Dia</CardTitle>
        <CardDescription>{agendamentos.length} agendamentos hoje</CardDescription>
      </CardHeader>
      <CardContent>
        {agendamentos.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhum agendamento hoje</p>
        ) : (
          <div className="space-y-2">
            {agendamentos.map((agendamento) => (
              <div key={agendamento.id} className="flex items-center justify-between p-2 rounded-lg bg-muted">
                <div className="space-y-1">
                  <p className="text-sm font-medium">{agendamento.pet}</p>
                  <p className="text-xs text-muted-foreground">{agendamento.tutor}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">{formatTime(agendamento.horario)}</span>
                  <Badge className={getStatusColor(agendamento.status)}>
                    {agendamento.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}