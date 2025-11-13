"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatDate } from "@/lib/utils"
import { AlertTriangle, Calendar, FileText, Syringe, Upload } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface Pet {
  id: string
  nome: string
  especie: string
  raca: string
  idade: string
  peso: string
  sexo: string
  cor: string
  microchip: string
  alergias: string[]
  condicoesCronicas: string[]
  foto: string
  tutor: string
  resumoIA: string
}

interface Consulta {
  id: string
  data: string
  tipo: string
  resumo: string
  veterinario: string
}

interface Dieta {
  id: string
  nome: string
  dataInicio: string
  dataFim: string
  arquivo: string
}

interface Exame {
  id: string
  tipo: string
  data: string
  resultado: string
  arquivo: string
}

interface Vacina {
  id: string
  nome: string
  data: string
  proximaDose: string
  status: string
}

const mockPet: Pet = {
  id: '1',
  nome: 'Rex',
  especie: 'Cão',
  raca: 'Golden Retriever',
  idade: '3 anos',
  peso: '25 kg',
  sexo: 'Macho',
  cor: 'Dourado',
  microchip: '123456789012345',
  alergias: ['Pólen', 'Ácaros'],
  condicoesCronicas: ['Displasia de quadril'],
  foto: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=300&h=300&fit=crop',
  tutor: 'João Silva',
  resumoIA: 'Cão saudável, vacinas em dia. Necessita acompanhamento para displasia de quadril. Recomendado exercícios moderados.'
}

const mockConsultas: Consulta[] = [
  {
    id: '1',
    data: '2024-10-15',
    tipo: 'Check-up',
    resumo: 'Exame físico normal, vacina V8 administrada',
    veterinario: 'Dr. Carlos'
  },
  {
    id: '2',
    data: '2024-09-10',
    tipo: 'Consulta',
    resumo: 'Tratamento para alergia sazonal, medicamento prescrito',
    veterinario: 'Dr. Ana'
  }
]

const mockDietas: Dieta[] = [
  {
    id: '1',
    nome: 'Hipocalórica',
    dataInicio: '2024-10-01',
    dataFim: '2024-12-01',
    arquivo: 'dieta_hipocalorica.pdf'
  }
]

const mockExames: Exame[] = [
  {
    id: '1',
    tipo: 'Hemograma',
    data: '2024-10-15',
    resultado: 'Normal',
    arquivo: 'hemograma_2024_10_15.pdf'
  }
]

const mockVacinas: Vacina[] = [
  {
    id: '1',
    nome: 'V8',
    data: '2024-10-15',
    proximaDose: '2025-10-15',
    status: 'Em dia'
  }
]

const pesoData = [
  { mes: 'Jan', peso: 22 },
  { mes: 'Fev', peso: 23 },
  { mes: 'Mar', peso: 24 },
  { mes: 'Abr', peso: 24.5 },
  { mes: 'Mai', peso: 25 },
  { mes: 'Jun', peso: 25.5 },
]

export default function PetDetalhesPage({ params }: { params: { id: string } }) {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src={mockPet.foto}
            alt={mockPet.nome}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <h1 className="text-3xl font-bold">{mockPet.nome}</h1>
            <p className="text-muted-foreground">{mockPet.especie} - {mockPet.raca}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {mockPet.alergias.length > 0 && (
            <Badge variant="destructive" className="flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" />
              Alergias
            </Badge>
          )}
          {mockPet.condicoesCronicas.length > 0 && (
            <Badge variant="destructive" className="flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" />
              Condições Crônicas
            </Badge>
          )}
        </div>
      </div>

      <Tabs defaultValue="visao-geral" className="space-y-4">
        <TabsList>
          <TabsTrigger value="visao-geral">Visão Geral</TabsTrigger>
          <TabsTrigger value="consultas">Consultas</TabsTrigger>
          <TabsTrigger value="dietas">Dietas</TabsTrigger>
          <TabsTrigger value="exames-vacinas">Exames e Vacinas</TabsTrigger>
          <TabsTrigger value="arquivos">Arquivos</TabsTrigger>
        </TabsList>

        <TabsContent value="visao-geral" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Informações Básicas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Tutor:</span>
                  <span className="text-sm font-medium">{mockPet.tutor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Idade:</span>
                  <span className="text-sm font-medium">{mockPet.idade}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Peso:</span>
                  <span className="text-sm font-medium">{mockPet.peso}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Sexo:</span>
                  <span className="text-sm font-medium">{mockPet.sexo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Cor:</span>
                  <span className="text-sm font-medium">{mockPet.cor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Microchip:</span>
                  <span className="text-sm font-medium">{mockPet.microchip}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Resumo do Histórico Médico (IA)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{mockPet.resumoIA}</p>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Gráfico de Peso</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={pesoData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="mes" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="peso" stroke="#8884d8" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {mockPet.alergias.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Alergias</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {mockPet.alergias.map((alergia, index) => (
                    <Badge key={index} variant="destructive">{alergia}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {mockPet.condicoesCronicas.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Condições Crônicas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {mockPet.condicoesCronicas.map((condicao, index) => (
                    <Badge key={index} variant="destructive">{condicao}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="consultas" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Histórico de Consultas</h2>
            <Button>Registrar Nova Consulta</Button>
          </div>
          <div className="space-y-3">
            {mockConsultas.map((consulta) => (
              <Card key={consulta.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{consulta.tipo}</CardTitle>
                      <CardDescription>{formatDate(consulta.data)} - {consulta.veterinario}</CardDescription>
                    </div>
                    <Badge>Concluído</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{consulta.resumo}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="dietas" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Dietas</h2>
            <Button>
              <Upload className="h-4 w-4 mr-2" />
              Adicionar Nova Dieta (PDF)
            </Button>
          </div>
          <div className="space-y-3">
            {mockDietas.map((dieta) => (
              <Card key={dieta.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{dieta.nome}</CardTitle>
                      <CardDescription>
                        {formatDate(dieta.dataInicio)} - {formatDate(dieta.dataFim)}
                      </CardDescription>
                    </div>
                    <Badge>Ativa</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{dieta.arquivo}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="exames-vacinas" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">Exames</h2>
              <div className="space-y-3">
                {mockExames.map((exame) => (
                  <Card key={exame.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{exame.tipo}</CardTitle>
                          <CardDescription>{formatDate(exame.data)}</CardDescription>
                        </div>
                        <Badge>{exame.resultado}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        Ver Resultado
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-4">Vacinas</h2>
              <div className="space-y-3">
                {mockVacinas.map((vacina) => (
                  <Card key={vacina.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{vacina.nome}</CardTitle>
                          <CardDescription>
                            Próxima dose: {formatDate(vacina.proximaDose)}
                          </CardDescription>
                        </div>
                        <Badge>{vacina.status}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Aplicada em: {formatDate(vacina.data)}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="arquivos" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Arquivos</h2>
            <Button>
              <Upload className="h-4 w-4 mr-2" />
              Adicionar Arquivo
            </Button>
          </div>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Nenhum arquivo adicionado ainda</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}