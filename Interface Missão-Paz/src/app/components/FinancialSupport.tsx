import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Save, DollarSign } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { mockMigrants } from "../data/mockData";

export function FinancialSupport() {
  const navigate = useNavigate();
  const { id } = useParams();
  const migrant = mockMigrants.find((m) => m.id === id);

  const [formData, setFormData] = useState({
    title: "",
    serviceDate: new Date().toLocaleDateString("pt-BR"),
    professionalName: "",
    amount: "",
    reason: "",
    reasonObservation: "",
    material: "",
    materialObservation: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Financial support submitted:", formData);
    navigate(`/migrants/${id}`);
  };

  if (!migrant) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Migrante não encontrado</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate(`/migrants/${id}`)}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">
                Apoio Material Financeiro
              </h2>
              <p className="text-gray-600 mt-1">Migrante: {migrant.title}</p>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* General Information */}
        <Card className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Informações Gerais</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Label htmlFor="title">Título</Label>
              <Input
                id="title"
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Título do serviço"
              />
            </div>
            <div>
              <Label htmlFor="migrant">Migrante</Label>
              <Input
                id="migrant"
                type="text"
                value={migrant.title}
                disabled
                className="bg-gray-50"
              />
              <p className="text-xs text-gray-500 mt-1">
                O Sistema preenche este campo automaticamente após salvar o registro, nunca
                alterar manualmente.
              </p>
            </div>
            <div>
              <Label htmlFor="serviceDate">Data Efetiva de Atendimento</Label>
              <Input
                id="serviceDate"
                type="text"
                value={formData.serviceDate}
                onChange={(e) => setFormData({ ...formData, serviceDate: e.target.value })}
                placeholder="DD/MM/AAAA"
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="professionalName">Nome do Profissional</Label>
              <Input
                id="professionalName"
                type="text"
                value={formData.professionalName}
                onChange={(e) =>
                  setFormData({ ...formData, professionalName: e.target.value })
                }
                placeholder="Nome completo do profissional responsável pelo atendimento."
              />
            </div>
          </div>
        </Card>

        {/* Financial Support */}
        <Card className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Apoio Financeiro</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="amount">Dinheiro</Label>
              <Input
                id="amount"
                type="text"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="R$ 0,00"
              />
            </div>
            <div>
              <Label htmlFor="reason">Motivo</Label>
              <Select
                value={formData.reason}
                onValueChange={(value) => setFormData({ ...formData, reason: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o motivo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="aluguel">Aluguel</SelectItem>
                  <SelectItem value="alimentacao">Alimentação</SelectItem>
                  <SelectItem value="transporte">Transporte</SelectItem>
                  <SelectItem value="saude">Saúde</SelectItem>
                  <SelectItem value="documentacao">Documentação</SelectItem>
                  <SelectItem value="outros">Outros</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="reasonObservation">Observação Motivo</Label>
              <Textarea
                id="reasonObservation"
                value={formData.reasonObservation}
                onChange={(e) =>
                  setFormData({ ...formData, reasonObservation: e.target.value })
                }
                placeholder="Detalhes sobre o motivo do apoio financeiro..."
                rows={3}
              />
            </div>
          </div>
        </Card>

        {/* Material Support */}
        <Card className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Apoio Material</h3>
          <div className="grid grid-cols-1 gap-6">
            <div>
              <Label htmlFor="material">Material</Label>
              <Select
                value={formData.material}
                onValueChange={(value) => setFormData({ ...formData, material: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o tipo de material" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cesta-basica">Cesta Básica</SelectItem>
                  <SelectItem value="roupas">Roupas</SelectItem>
                  <SelectItem value="calcados">Calçados</SelectItem>
                  <SelectItem value="cobertores">Cobertores</SelectItem>
                  <SelectItem value="higiene">Produtos de Higiene</SelectItem>
                  <SelectItem value="outros">Outros</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="materialObservation">Observação Material</Label>
              <Textarea
                id="materialObservation"
                value={formData.materialObservation}
                onChange={(e) =>
                  setFormData({ ...formData, materialObservation: e.target.value })
                }
                placeholder="Detalhes sobre o material fornecido..."
                rows={3}
              />
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(`/migrants/${id}`)}
          >
            Cancelar
          </Button>
          <Button type="submit" className="bg-green-600 hover:bg-green-700">
            <Save className="w-4 h-4 mr-2" />
            Salvar Registro
          </Button>
        </div>
      </form>
    </div>
  );
}
