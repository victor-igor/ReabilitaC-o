"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { formatDate } from "@/lib/utils"
import { Calendar, FileText, Pill, Save, Send, Syringe } from "lucide-react"
import { useState } from "react"

export default function NovaConsultaPage() {
  const [formData, setFormData] = useState({
    anamnese: '',
    exameFisico: '',
    diagnostico: '',
    tratamento: ''
  })

  const handleSave = () => {
    console.log('[Consulta] Dados salvos:', formData)
    alert('Consulta salva com sucesso!')
  }

  const handleGenerateSummary = () => {
    console.log('[Consulta] Gerando resumo com IA...')
    alert('Resumo gerado com IA!')
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Registrar Nova Consulta</h1>
        <p className="text-muted-foreground">Pet: Rex - Tutor: João Silva</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Anamnese */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Anamnese
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="queixa">Queixa Principal</Label>
                <Textarea
                  id="queixa"
                  placeholder="Descreva a queixa principal do pet..."
                  className="min-h-[100px]"
                  value={formData.anamnese}
                  onChange={(e) => setFormData({ ...formData, anamnese: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="historico">Histórico</Label>
                <Textarea
                  id="historico"
                  placeholder="Histórico da doença atual..."
                  className="min-h-[100px]"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Exame Físico */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Exame Físico
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="temperatura">Temperatura (°C)</Label>
                  <Input id="temperatura" type="number" step="0.1" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="frequencia-cardiaca">FC (bpm)</Label>
                  <Input id="frequencia-cardiaca" type="number" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="frequencia-respiratoria">FR (mpm)</Label>
                  <Input id="frequencia-respiratoria" type="number" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="peso">Peso (kg)</Label>
                  <Input id="peso" type="number" step="0.1" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="observacoes">Observações</Label>
                <Textarea
                  id="observacoes"
                  placeholder="Observações do exame físico..."
                  className="min-h-[100px]"
                  value={formData.exameFisico}
                  onChange={(e) => setFormData({ ...formData, exameFisico: e.target.value })}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Diagnóstico */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Diagnóstico
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="diagnostico-principal">Diagnóstico Principal</Label>
                <Input
                  id="diagnostico-principal"
                  placeholder="Diagnóstico principal"
                  value={formData.diagnostico}
                  onChange={(e) => setFormData({ ...formData, diagnostico: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="diagnosticos-secundarios">Diagnósticos Secundários</Label>
                <Textarea
                  id="diagnosticos-secundarios"
                  placeholder="Diagnósticos secundários..."
                  className="min-h-[80px]"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tratamento */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pill className="h-5 w-5" />
              Tratamento
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="tratamento">Plano Terapêutico</Label>
                <Textarea
                  id="tratamento"
                  placeholder="Descreva o plano de tratamento..."
                  className="min-h-[120px]"
                  value={formData.tratamento}
                  onChange={(e) => setFormData({ ...formData, tratamento: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="medicamentos">Medicamentos</Label>
                <Textarea
                  id="medicamentos"
                  placeholder="Medicamentos prescritos..."
                  className="min-h-[80px]"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Ações Rápidas */}
      <Card>
        <CardHeader>
          <CardTitle>Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">
              <Syringe className="h-4 w-4 mr-2" />
              Solicitar Exame
            </Button>
            <Button variant="outline">
              <Syringe className="h-4 w-4 mr-2" />
              Registrar Vacina
            </Button>
            <Button variant="outline" onClick={handleGenerateSummary}>
              <FileText className="h-4 w-4 mr-2" />
              Gerar Resumo com IA
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Ações Finais */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" size="lg">
          <Save className="h-4 w-4 mr-2" />
          Salvar Rascunho
        </Button>
        <Button size="lg" onClick={handleSave}>
          <Send className="h-4 w-4 mr-2" />
          Finalizar e Salvar
        </Button>
      </div>
    </div>
  )
}