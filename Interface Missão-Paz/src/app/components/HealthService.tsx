import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router";
import { ArrowLeft, Save, Heart, DollarSign } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { mockMigrants } from "../data/mockData";

export function HealthService() {
  const navigate = useNavigate();
  const { id } = useParams();
  const migrant = mockMigrants.find((m) => m.id === id);

  const [formData, setFormData] = useState({
    title: "",
    serviceDate: new Date().toLocaleDateString("pt-BR"),
    professionalName: "",
    hasHealthProblems: false,
    healthProblems: "",
    hasAllergies: false,
    allergies: "",
    hasVaccineCard: false,
    vaccinesNeeded: false,
    notes: "",
    medications: "",
    virus: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Health service submitted:", formData);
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
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Atendimento Saúde</h2>
              <p className="text-gray-600 mt-1">Migrante: {migrant.title}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Link to Financial Support */}
      <Link to={`/migrants/${id}/financial-support`}>
        <Card className="p-4 bg-green-50 border-green-200 hover:bg-green-100 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <DollarSign className="w-5 h-5 text-green-600" />
            <span className="text-green-900 font-medium">Apoio Material Financeiro</span>
          </div>
        </Card>
      </Link>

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
                placeholder="Título do atendimento"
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

        {/* Health Assessment */}
        <Card className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Avaliação de Saúde</h3>
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Checkbox
                  id="hasHealthProblems"
                  checked={formData.hasHealthProblems}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, hasHealthProblems: checked === true })
                  }
                />
                <Label htmlFor="hasHealthProblems" className="cursor-pointer">
                  Problemas de saúde?
                </Label>
              </div>
              {formData.hasHealthProblems && (
                <Textarea
                  id="healthProblems"
                  value={formData.healthProblems}
                  onChange={(e) =>
                    setFormData({ ...formData, healthProblems: e.target.value })
                  }
                  placeholder="Descreva os problemas de saúde..."
                  rows={3}
                />
              )}
            </div>

            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Checkbox
                  id="hasAllergies"
                  checked={formData.hasAllergies}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, hasAllergies: checked === true })
                  }
                />
                <Label htmlFor="hasAllergies" className="cursor-pointer">
                  Algum tipo de alergia?
                </Label>
              </div>
              {formData.hasAllergies && (
                <Textarea
                  id="allergies"
                  value={formData.allergies}
                  onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                  placeholder="Descreva as alergias..."
                  rows={3}
                />
              )}
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="hasVaccineCard"
                checked={formData.hasVaccineCard}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, hasVaccineCard: checked === true })
                }
              />
              <Label htmlFor="hasVaccineCard" className="cursor-pointer">
                Carteira de vacinação?
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="vaccinesNeeded"
                checked={formData.vaccinesNeeded}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, vaccinesNeeded: checked === true })
                }
              />
              <Label htmlFor="vaccinesNeeded" className="cursor-pointer">
                Quais vacinas?
              </Label>
            </div>
          </div>
        </Card>

        {/* Additional Information */}
        <Card className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">
            Informações Adicionais
          </h3>
          <div className="space-y-6">
            <div>
              <Label htmlFor="notes">Relatório</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Notas gerais sobre o atendimento..."
                rows={4}
              />
            </div>
            <div>
              <Label htmlFor="medications">Medicamentos utilizados</Label>
              <Textarea
                id="medications"
                value={formData.medications}
                onChange={(e) => setFormData({ ...formData, medications: e.target.value })}
                placeholder="Liste os medicamentos utilizados..."
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="virus">Vírus</Label>
              <Textarea
                id="virus"
                value={formData.virus}
                onChange={(e) => setFormData({ ...formData, virus: e.target.value })}
                placeholder="Informações sobre vírus ou doenças infecciosas..."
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
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
            <Save className="w-4 h-4 mr-2" />
            Salvar Registro
          </Button>
        </div>
      </form>
    </div>
  );
}
