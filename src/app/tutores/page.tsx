"use client"

import { Badge } from "@/components/ui/badge"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { TutorModal } from "@/components/tutores/TutorModal"
import { Search } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

interface Tutor {
  id: string
  nome: string
  email: string
  telefone: string
  cpf: string
  status: 'ativo' | 'lead' | 'inativo'
  numeroPets: number
  dataCadastro: string
}

const mockTutores: Tutor[] = [
  {
    id: '1',
    nome: 'João Silva',
    email: 'joao.silva@email.com',
    telefone: '(11) 98765-4321',
    cpf: '123.456.789-00',
    status: 'ativo',
    numeroPets: 2,
    dataCadastro: '2024-01-15'
  },
  {
    id: '2',
    nome: 'Maria Santos',
    email: 'maria.santos@email.com',
    telefone: '(11) 99876-5432',
    cpf: '987.654.321-00',
    status: 'ativo',
    numeroPets: 1,
    dataCadastro: '2024-02-20'
  },
  {
    id: '3',
    nome: 'Pedro Oliveira',
    email: 'pedro.oliveira@email.com',
    telefone: '(11) 91234-5678',
    cpf: '456.789.123-00',
    status: 'lead',
    numeroPets: 0,
    dataCadastro: '2024-03-10'
  }
]

export default function TutoresPage() {
  const [tutores, setTutores] = useState<Tutor[]>(mockTutores)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('todos')

  const filteredTutores = tutores.filter(tutor => {
    const matchesSearch = tutor.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tutor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tutor.telefone.includes(searchTerm)
    const matchesStatus = statusFilter === 'todos' || tutor.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleSaveTutor = (novoTutor: any) => {
    const tutor: Tutor = {
      id: String(tutores.length + 1),
      ...novoTutor,
      numeroPets: 0,
      dataCadastro: new Date().toISOString().split('T')[0]
    }
    setTutores([...tutores, tutor])
    console.log('[Tutores] Novo tutor cadastrado:', tutor)
  }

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
          <h1 className="text-3xl font-bold">Tutores</h1>
          <p className="text-muted-foreground">Gerenciamento de tutores</p>
        </div>
        <TutorModal onSave={handleSaveTutor} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Tutores</CardTitle>
          <CardDescription>
            {filteredTutores.length} tutores encontrados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Pesquisar por nome, email ou telefone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="ativo">Ativo</SelectItem>
                <SelectItem value="lead">Lead</SelectItem>
                <SelectItem value="inativo">Inativo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Telefone</TableHead>
                  <TableHead>Nº Pets</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Data Cadastro</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTutores.map((tutor) => (
                  <TableRow key={tutor.id}>
                    <TableCell className="font-medium">{tutor.nome}</TableCell>
                    <TableCell>{tutor.email}</TableCell>
                    <TableCell>{tutor.telefone}</TableCell>
                    <TableCell>{tutor.numeroPets}</TableCell>
                    <TableCell>
                      <Badge className={getStatusBadge(tutor.status)}>
                        {tutor.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{tutor.dataCadastro}</TableCell>
                    <TableCell>
                      <Link href={`/tutores/${tutor.id}`}>
                        <Button variant="outline" size="sm">
                          Ver Detalhes
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredTutores.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Nenhum tutor encontrado</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}