import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate } from "@/lib/utils"

interface Atividade {
  id: string
  tipo: 'consulta' | 'ia' | 'mensagem' | 'agendamento'
  titulo: string
  descricao: string
  data: string
  usuario: string
}

interface FeedAtividadeProps {
  atividades: Atividade[]
  loading?: boolean
}

export function FeedAtividade({ atividades, loading = false }: FeedAtividadeProps) {
  if (loading) {
    return (
      <Card className="col-span-1">
        <CardHeader>
          <CardTitle>Feed de Atividades</CardTitle>
          <CardDescription>Carregando atividades...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-3 p-2 rounded-lg bg-muted animate-pulse">
                <div className="h-8 w-8 bg-muted-foreground/20 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-40 bg-muted-foreground/20 rounded"></div>
                  <div className="h-3 w-32 bg-muted-foreground/10 rounded"></div>
                  <div className="h-3 w-24 bg-muted-foreground/10 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case 'consulta': return 'bg-blue-100 text-blue-800'
      case 'ia': return 'bg-purple-100 text-purple-800'
      case 'mensagem': return 'bg-green-100 text-green-800'
      case 'agendamento': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Feed de Atividades</CardTitle>
        <CardDescription>Interações recentes</CardDescription>
      </CardHeader>
      <CardContent>
        {atividades.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhuma atividade recente</p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {atividades.map((atividade) => (
              <div key={atividade.id} className="flex gap-3 p-2 rounded-lg bg-muted">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-xs font-medium">
                    {atividade.usuario.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{atividade.titulo}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${getTipoColor(atividade.tipo)}`}>
                      {atividade.tipo}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{atividade.descricao}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(atividade.data)} por {atividade.usuario}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}