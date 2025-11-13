"use client"

import { AgendaCard } from "@/components/dashboard/AgendaCard"
import { AlertasCard } from "@/components/dashboard/AlertasCard"
import { FeedAtividade } from "@/components/dashboard/FeedAtividade"
import { useEffect, useState } from "react"

// Dados mock para demonstração
const mockAgendamentos = [
  {
    id: '1',
    pet: 'Rex',
    tutor: 'João Silva',
    horario: '2024-11-13T09:00:00',
    tipo: 'Consulta',
    status: 'confirmado' as const
  },
  {
    id: '2',
    pet: 'Luna',
    tutor: 'Maria Santos',
    horario: '2024-11-13T10:30:00',
    tipo: 'Vacina',
    status: 'agendado' as const
  },
  {
    id: '3',
    pet: 'Thor',
    tutor: 'Pedro Oliveira',
    horario: '2024-11-13T14:00:00',
    tipo: 'Consulta',
    status: 'confirmado' as const
  }
]

const mockAlertas = [
  {
    id: '1',
    tipo: 'vacina' as const,
    titulo: 'Vacina V8 - Rex',
    descricao: 'Próxima dose em 3 dias',
    prioridade: 'media' as const,
    data: '2024-11-16'
  },
  {
    id: '2',
    tipo: 'followup' as const,
    titulo: 'Retorno Luna',
    descricao: 'Pós-cirurgia - agendar retorno',
    prioridade: 'alta' as const,
    data: '2024-11-14'
  },
  {
    id: '3',
    tipo: 'chip' as const,
    titulo: 'Recarga chip WhatsApp',
    descricao: 'Saldo abaixo de 20%',
    prioridade: 'alta' as const,
    data: '2024-11-13'
  }
]

const mockAtividades = [
  {
    id: '1',
    tipo: 'consulta' as const,
    titulo: 'Consulta realizada - Rex',
    descricao: 'Check-up anual com vacinação',
    data: '2024-11-12T15:30:00',
    usuario: 'Dr. Carlos'
  },
  {
    id: '2',
    tipo: 'ia' as const,
    titulo: 'Resumo IA gerado - Luna',
    descricao: 'Análise de histórico médico completo',
    data: '2024-11-12T14:15:00',
    usuario: 'Sistema IA'
  },
  {
    id: '3',
    tipo: 'mensagem' as const,
    titulo: 'Mensagem enviada - Thor',
    descricao: 'Lembrete de vacinação para tutor',
    data: '2024-11-12T10:45:00',
    usuario: 'Dr. Ana'
  }
]

export default function Dashboard() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simular carregamento
    const timer = setTimeout(() => {
      setLoading(false)
      console.log('[Dashboard] Dados carregados')
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Visão geral do sistema</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AgendaCard agendamentos={mockAgendamentos} loading={loading} />
        <AlertasCard alertas={mockAlertas} loading={loading} />
        <FeedAtividade atividades={mockAtividades} loading={loading} />
      </div>
    </div>
  )
}