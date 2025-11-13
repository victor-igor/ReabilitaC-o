"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { formatDate, formatTime } from "@/lib/utils"
import { Calendar, ChevronLeft, ChevronRight, Clock } from "lucide-react"
import { useState } from "react"

interface EventoAgenda {
  id: string
  titulo: string
  pet: string
  tutor: string
  data: string
  hora: string
  duracao: number
  tipo: 'consulta' | 'vacina' | 'cirurgia'
  status: 'agendado' | 'confirmado' | 'concluido' | 'cancelado'
  veterinario: string
  cor: string
}

const mockEventos: EventoAgenda[] = [
  {
    id: '1',
    titulo: 'Consulta - Rex',
    pet: 'Rex',
    tutor: 'João Silva',
    data: '2024-11-13',
    hora: '09:00',
    duracao: 60,
    tipo: 'consulta',
    status: 'confirmado',
    veterinario: 'Dr. Carlos',
    cor: 'bg-blue-500'
  },
  {
    id: '2',
    titulo: 'Vacina - Luna',
    pet: 'Luna',
    tutor: 'Maria Santos',
    data: '2024-11-13',
    hora: '10:30',
    duracao: 30,
    tipo: 'vacina',
    status: 'agendado',
    veterinario: 'Dr. Ana',
    cor: 'bg-green-500'
  },
  {
    id: '3',
    titulo: 'Cirurgia - Thor',
    pet: 'Thor',
    tutor: 'Pedro Oliveira',
    data: '2024-11-13',
    hora: '14:00',
    duracao: 120,
    tipo: 'cirurgia',
    status: 'confirmado',
    veterinario: 'Dr. Carlos',
    cor: 'bg-red-500'
  }
]

const veterinarios = ['Dr. Carlos', 'Dr. Ana', 'Dr. Pedro', 'Dra. Marina']

export default function AgendaPage() {
  const [visualizacao, setVisualizacao] = useState<'dia' | 'semana' | 'mes'>('dia')
  const [dataAtual, setDataAtual] = useState(new Date())
  const [veterinarioSelecionado, setVeterinarioSelecionado] = useState<string>('todos')

  const eventosFiltrados = mockEventos.filter(evento => {
    if (veterinarioSelecionado !== 'todos') {
      return evento.veterinario === veterinarioSelecionado
    }
    return true
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmado': return 'border-green-500 bg-green-50'
      case 'agendado': return 'border-blue-500 bg-blue-50'
      case 'concluido': return 'border-gray-500 bg-gray-50'
      case 'cancelado': return 'border-red-500 bg-red-50'
      default: return 'border-gray-500 bg-gray-50'
    }
  }

  const navegarData = (direcao: 'anterior' | 'proximo') => {
    const novaData = new Date(dataAtual)
    if (visualizacao === 'dia') {
      novaData.setDate(novaData.getDate() + (direcao === 'proximo' ? 1 : -1))
    } else if (visualizacao === 'semana') {
      novaData.setDate(novaData.getDate() + (direcao === 'proximo' ? 7 : -7))
    } else {
      novaData.setMonth(novaData.getMonth() + (direcao === 'proximo' ? 1 : -1))
    }
    setDataAtual(novaData)
  }

  const formatarDataAtual = () => {
    if (visualizacao === 'dia') {
      return formatDate(dataAtual)
    } else if (visualizacao === 'semana') {
      const inicio = new Date(dataAtual)
      inicio.setDate(dataAtual.getDate() - dataAtual.getDay())
      const fim = new Date(inicio)
      fim.setDate(inicio.getDate() + 6)
      return `${formatDate(inicio)} - ${formatDate(fim)}`
    } else {
      return dataAtual.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
    }
  }

  const handleDragStart = (e: React.DragEvent, eventoId: string) => {
    e.dataTransfer.setData('text/plain', eventoId)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent, novoHorario: string) => {
    e.preventDefault()
    const eventoId = e.dataTransfer.getData('text/plain')
    console.log('[Agenda] Evento', eventoId, 'reagendado para', novoHorario)
    alert('Evento reagendado com sucesso!')
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Agenda</h1>
          <p className="text-muted-foreground">Gerenciamento de agendamentos</p>
        </div>
        <div className="flex items-center gap-2">
          <Button>+ Novo Agendamento</Button>
        </div>
      </div>

      {/* Controles */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" onClick={() => navegarData('anterior')}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{formatarDataAtual()}</span>
              </div>
              <Button variant="outline" size="icon" onClick={() => navegarData('proximo')}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center gap-4">
              <Select value={visualizacao} onValueChange={(value: any) => setVisualizacao(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dia">Dia</SelectItem>
                  <SelectItem value="semana">Semana</SelectItem>
                  <SelectItem value="mes">Mês</SelectItem>
                </SelectContent>
              </Select>
              <Select value={veterinarioSelecionado} onValueChange={setVeterinarioSelecionado}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os Veterinários</SelectItem>
                  {veterinarios.map((vet) => (
                    <SelectItem key={vet} value={vet}>{vet}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Grade de Horários */}
      <Card>
        <CardHeader>
          <CardTitle>Horários</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {Array.from({ length: 12 }, (_, i) => {
              const hora = `${8 + i}:00`
              const evento = eventosFiltrados.find(e => e.hora === hora)
              
              return (
                <div
                  key={hora}
                  className="flex items-center gap-4 p-3 rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50 transition-colors"
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, hora)}
                >
                  <div className="w-16 text-sm font-medium text-muted-foreground">
                    <Clock className="h-4 w-4 inline mr-1" />
                    {hora}
                  </div>
                  <div className="flex-1">
                    {evento ? (
                      <div
                        className={`p-3 rounded-lg border-2 cursor-move ${getStatusColor(evento.status)}`}
                        draggable
                        onDragStart={(e) => handleDragStart(e, evento.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium">{evento.titulo}</h3>
                            <p className="text-sm text-muted-foreground">{evento.tutor}</p>
                            <p className="text-sm text-muted-foreground">{evento.veterinario}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-xs text-muted-foreground">{evento.duracao}min</span>
                            <div className={`w-3 h-3 rounded-full ${evento.cor} mt-1`}></div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground">Horário disponível</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Legenda */}
      <Card>
        <CardHeader>
          <CardTitle>Legenda</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-blue-500"></div>
              <span className="text-sm">Consulta</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500"></div>
              <span className="text-sm">Vacina</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-500"></div>
              <span className="text-sm">Cirurgia</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-2 border-green-500 bg-green-50"></div>
              <span className="text-sm">Confirmado</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-2 border-blue-500 bg-blue-50"></div>
              <span className="text-sm">Agendado</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}