"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

interface Chip {
  id: string
  numero: string
  nome: string
  status: 'ativo' | 'inativo' | 'sem-saldo'
  saldo: number
  validade: string
  dataCadastro: string
}

const mockChips: Chip[] = [
  {
    id: '1',
    numero: '+55 11 98765-4321',
    nome: 'WhatsApp Principal',
    status: 'ativo',
    saldo: 150.50,
    validade: '2025-12-31',
    dataCadastro: '2024-01-15'
  },
  {
    id: '2',
    numero: '+55 11 99876-5432',
    nome: 'WhatsApp Secundário',
    status: 'sem-saldo',
    saldo: 5.20,
    validade: '2024-11-30',
    dataCadastro: '2024-02-20'
  },
  {
    id: '3',
    numero: '+55 11 91234-5678',
    nome: 'WhatsApp Marketing',
    status: 'inativo',
    saldo: 0.00,
    validade: '2024-10-15',
    dataCadastro: '2024-03-10'
  }
]

interface ChipModalProps {
  onSave: (chip: any) => void
}

function ChipModal({ onSave }: ChipModalProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    numero: '',
    nome: '',
    status: 'ativo'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
    setOpen(false)
    setFormData({ numero: '', nome: '', status: 'ativo' })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>+ Novo Chip</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cadastrar Novo Chip WhatsApp</DialogTitle>
          <DialogDescription>
            Preencha os dados do novo chip para comunicação via WhatsApp.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="numero">Número WhatsApp</Label>
            <Input
              id="numero"
              placeholder="+55 11 98765-4321"
              value={formData.numero}
              onChange={(e) => setFormData({ ...formData, numero: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="nome">Nome Identificação</Label>
            <Input
              id="nome"
              placeholder="WhatsApp Principal"
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ativo">Ativo</SelectItem>
                <SelectItem value="inativo">Inativo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Salvar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default function ComunicacaoPage() {
  const [chips, setChips] = useState<Chip[]>(mockChips)

  const handleSaveChip = (novoChip: any) => {
    const chip: Chip = {
      id: String(chips.length + 1),
      ...novoChip,
      saldo: 100.00,
      validade: '2025-12-31',
      dataCadastro: new Date().toISOString().split('T')[0]
    }
    setChips([...chips, chip])
    console.log('[Comunicação] Novo chip cadastrado:', chip)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ativo': return 'bg-green-100 text-green-800'
      case 'inativo': return 'bg-red-100 text-red-800'
      case 'sem-saldo': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getSaldoColor = (saldo: number) => {
    if (saldo < 20) return 'text-red-600'
    if (saldo < 50) return 'text-yellow-600'
    return 'text-green-600'
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gerenciamento de Comunicação</h1>
          <p className="text-muted-foreground">Administração de chips WhatsApp</p>
        </div>
        <ChipModal onSave={handleSaveChip} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Chips WhatsApp</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Número</TableHead>
                  <TableHead>Nome</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Saldo</TableHead>
                  <TableHead>Validade</TableHead>
                  <TableHead>Data Cadastro</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {chips.map((chip) => (
                  <TableRow key={chip.id}>
                    <TableCell className="font-medium">{chip.numero}</TableCell>
                    <TableCell>{chip.nome}</TableCell>
                    <TableCell>
                      <Badge className={getStatusBadge(chip.status)}>
                        {chip.status.replace('-', ' ')}
                      </Badge>
                    </TableCell>
                    <TableCell className={getSaldoColor(chip.saldo)}>
                      R$ {chip.saldo.toFixed(2)}
                    </TableCell>
                    <TableCell>{chip.validade}</TableCell>
                    <TableCell>{chip.dataCadastro}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Editar</Button>
                        <Button variant="outline" size="sm" className="text-blue-600">
                          Recarregar
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}