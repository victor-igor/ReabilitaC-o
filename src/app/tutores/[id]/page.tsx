import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/utils"
import { Calendar, Mail, Phone, User } from "lucide-react"
import Link from "next/link"

interface Pet {
  id: string
  nome: string
  especie: string
  raca: string
  idade: string
  foto: string
}

interface Agendamento {
  id: string
  data: string
  tipo: string
  status: string
}

interface Mensagem {
  id: string
  tipo: string
  conteudo: string
  data: string
  status: string
}

interface Tutor {
  id: string
  nome: string
  email: string
  telefone: string
  cpf: string
  status: 'ativo' | 'lead' | 'inativo'
  dataCadastro: string
  resumoIA: string
}

const mockTutor: Tutor = {
  id: '1',
  nome: 'João Silva',
  email: 'joao.silva@email.com',
  telefone: '(11) 98765-4321',
  cpf: '123.456.789-00',
  status: 'ativo',
  dataCadastro: '2024-01-15',
  resumoIA: 'Tutor responsável, sempre pontual nos agendamentos. Pets bem cuidados e vacinados em dia.'
}

const mockPets: Pet[] = [
  {
    id: '1',
    nome: 'Rex',
    especie: 'Cão',
    raca: 'Golden Retriever',
    idade: '3 anos',
    foto: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=150&h=150&fit=crop'
  },
  {
    id: '2',
    nome: 'Luna',
    especie: 'Gato',
    raca: 'Persa',
    idade: '2 anos',
    foto: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=150&h=150&fit=crop'
  }
]

const mockAgendamentos: Agendamento[] = [
  {
    id: '1',
    data: '2024-11-10',
    tipo: 'Consulta',
    status: 'Concluído'
  },
  {
    id: '2',
    data: '2024-11-20',
    tipo: 'Vacina',
    status: 'Agendado'
  }
]

const mockMensagens: Mensagem[] = [
  {
    id: '1',
    tipo: 'WhatsApp',
    conteudo: 'Lembrete de consulta agendada para amanhã às 14h',
    data: '2024-11-09',
    status: 'Enviado'
  },
  {
    id: '2',
    tipo: 'Email',
    conteudo: 'Confirmação de agendamento de vacina',
    data: '2024-11-15',
    status: 'Enviado'
  }
]

export default function TutorDetalhesPage({ params }: { params: { id: string } }) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ativo': return 'bg-green-100 text-green-800'
      case 'lead': return 'bg-yellow-100 text-yellow-800'
      case 'inativo': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{mockTutor.nome}</h1>
          <p className="text-muted-foreground">Detalhes do tutor</p>
        </div>
        <Badge className={getStatusBadge(mockTutor.status)}>
          {mockTutor.status}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Informações Gerais */}
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Informações Gerais</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <User className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Nome</p>
                <p className="text-sm text-muted-foreground">{mockTutor.nome}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Email</p>
                <p className="text-sm text-muted-foreground">{mockTutor.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Telefone</p>
                <p className="text-sm text-muted-foreground">{mockTutor.telefone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Data de Cadastro</p>
                <p className="text-sm text-muted-foreground">{formatDate(mockTutor.dataCadastro)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resumo da IA */}
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Resumo da IA</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{mockTutor.resumoIA}</p>
          </CardContent>
        </Card>

        {/* Pets do Tutor */}
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Pets do Tutor</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mockPets.map((pet) => (
                <Link key={pet.id} href={`/pets/${pet.id}`}>
                  <Card className="overflow-hidden hover:shadow-md transition-all duration-200">
                    <img
                      src={pet.foto}
                      alt={pet.nome}
                      className="w-full h-32 object-cover"
                    />
                    <CardContent className="p-3">
                      <h3 className="font-medium">{pet.nome}</h3>
                      <p className="text-sm text-muted-foreground">{pet.especie} - {pet.raca}</p>
                      <p className="text-sm text-muted-foreground">{pet.idade}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Comunicação */}
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Comunicação</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockMensagens.map((mensagem) => (
                <div key={mensagem.id} className="p-3 rounded-lg bg-muted">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-medium">{mensagem.tipo}</span>
                    <Badge variant="outline">{mensagem.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{mensagem.conteudo}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(mensagem.data)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Histórico de Agendamentos */}
        <Card className="rounded-2xl md:col-span-2">
          <CardHeader>
            <CardTitle>Histórico de Agendamentos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockAgendamentos.map((agendamento) => (
                <div key={agendamento.id} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <div>
                    <p className="font-medium">{agendamento.tipo}</p>
                    <p className="text-sm text-muted-foreground">{formatDate(agendamento.data)}</p>
                  </div>
                  <Badge>{agendamento.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}