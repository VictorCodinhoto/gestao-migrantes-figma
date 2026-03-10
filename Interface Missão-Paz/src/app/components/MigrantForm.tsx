import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Save } from "lucide-react";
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

export function MigrantForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const migrant = isEditing ? mockMigrants.find((m) => m.id === id) : null;

  const [formData, setFormData] = useState({
    firstServiceDate: migrant?.firstServiceDate || "",
    referringInstitution: migrant?.referringInstitution || "",
    title: migrant?.title || "",
    gender: migrant?.gender || "",
    birthDate: migrant?.birthDate || "",
    birthCountry: migrant?.birthCountry || "",
    birthCity: migrant?.birthCity || "",
    birthState: migrant?.birthState || "",
    civilStatus: migrant?.civilStatus || "",
    motherName: migrant?.motherName || "",
    fatherName: migrant?.fatherName || "",
    spouseName: migrant?.spouseName || "",
    numberOfChildren: migrant?.numberOfChildren?.toString() || "",
    childrenInfo: migrant?.childrenInfo || "",
    religion: migrant?.religion || "",
    street: migrant?.address?.street || "",
    number: migrant?.address?.number || "",
    complement: migrant?.address?.complement || "",
    neighborhood: migrant?.address?.neighborhood || "",
    city: migrant?.address?.city || "",
    state: migrant?.address?.state || "",
    zipCode: migrant?.address?.zipCode || "",
    phone: migrant?.address?.phone || "",
    email: migrant?.address?.email || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would save to a backend
    console.log("Form submitted:", formData);
    navigate("/migrants");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate("/migrants")}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>
        <div>
          <h2 className="text-xl sm:text-2xl text-gray-900">
            {isEditing ? "Editar Migrante" : "Novo Migrante"}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-1">
            {isEditing
              ? "Atualize as informações do migrante"
              : "Preencha os dados para cadastrar um novo migrante"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <Card className="p-4 sm:p-6">
          <h3 className="text-base sm:text-lg text-gray-900 mb-4 sm:mb-6">Dados Pessoais</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <Label htmlFor="firstServiceDate">Data Primeiro Atendimento *</Label>
              <Input
                id="firstServiceDate"
                type="text"
                value={formData.firstServiceDate}
                onChange={(e) =>
                  setFormData({ ...formData, firstServiceDate: e.target.value })
                }
                placeholder="3/3/2026"
                required
              />
            </div>
            <div>
              <Label htmlFor="referringInstitution">Instituição que encaminhou</Label>
              <Select
                value={formData.referringInstitution}
                onValueChange={(value) =>
                  setFormData({ ...formData, referringInstitution: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nenhum">Nenhum</SelectItem>
                  <SelectItem value="caritas">Cáritas</SelectItem>
                  <SelectItem value="governo">Governo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="title">Título/Nome Completo *</Label>
              <Input
                id="title"
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Nome completo do migrante"
                required
              />
            </div>
            <div>
              <Label htmlFor="gender">Sexo *</Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => setFormData({ ...formData, gender: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="FEMININO">Feminino</SelectItem>
                  <SelectItem value="MASCULINO">Masculino</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="birthDate">Data Nascimento *</Label>
              <Input
                id="birthDate"
                type="text"
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                placeholder="DD/MM/AAAA"
                required
              />
            </div>
            <div>
              <Label htmlFor="birthCountry">País de Nascimento *</Label>
              <Input
                id="birthCountry"
                type="text"
                value={formData.birthCountry}
                onChange={(e) =>
                  setFormData({ ...formData, birthCountry: e.target.value })
                }
                placeholder="País de nascimento"
                required
              />
            </div>
            <div>
              <Label htmlFor="birthCity">Cidade de Nascimento</Label>
              <Input
                id="birthCity"
                type="text"
                value={formData.birthCity}
                onChange={(e) => setFormData({ ...formData, birthCity: e.target.value })}
                placeholder="Cidade de nascimento"
              />
            </div>
            <div>
              <Label htmlFor="birthState">Estado Civil *</Label>
              <Input
                id="birthState"
                type="text"
                value={formData.birthState}
                onChange={(e) => setFormData({ ...formData, birthState: e.target.value })}
                placeholder="UF"
              />
            </div>
            <div>
              <Label htmlFor="civilStatus">Estado Civil</Label>
              <Select
                value={formData.civilStatus}
                onValueChange={(value) => setFormData({ ...formData, civilStatus: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SOLTEIRO(A)">Solteiro(a)</SelectItem>
                  <SelectItem value="CASADO(A)">Casado(a)</SelectItem>
                  <SelectItem value="DIVORCIADO(A)">Divorciado(a)</SelectItem>
                  <SelectItem value="VIÚVO(A)">Viúvo(a)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Family Information */}
        <Card className="p-4 sm:p-6">
          <h3 className="text-base sm:text-lg text-gray-900 mb-4 sm:mb-6">Informações Familiares</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <Label htmlFor="motherName">Nome da Mãe *</Label>
              <Input
                id="motherName"
                type="text"
                value={formData.motherName}
                onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                placeholder="Nome completo da mãe"
                required
              />
            </div>
            <div>
              <Label htmlFor="fatherName">Nome do Pai</Label>
              <Input
                id="fatherName"
                type="text"
                value={formData.fatherName}
                onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                placeholder="Nome completo do pai"
              />
            </div>
            <div>
              <Label htmlFor="spouseName">Nome do Cônjuge</Label>
              <Input
                id="spouseName"
                type="text"
                value={formData.spouseName}
                onChange={(e) => setFormData({ ...formData, spouseName: e.target.value })}
                placeholder="Nome do cônjuge"
              />
            </div>
            <div>
              <Label htmlFor="numberOfChildren">Número de filhos</Label>
              <Input
                id="numberOfChildren"
                type="number"
                value={formData.numberOfChildren}
                onChange={(e) =>
                  setFormData({ ...formData, numberOfChildren: e.target.value })
                }
                placeholder="0"
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="childrenInfo">Nome e data de nascimento dos filhos</Label>
              <Textarea
                id="childrenInfo"
                value={formData.childrenInfo}
                onChange={(e) => setFormData({ ...formData, childrenInfo: e.target.value })}
                placeholder="Informações sobre os filhos..."
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="religion">Religião</Label>
              <Input
                id="religion"
                type="text"
                value={formData.religion}
                onChange={(e) => setFormData({ ...formData, religion: e.target.value })}
                placeholder="Religião"
              />
            </div>
          </div>
        </Card>

        {/* Address Information */}
        <Card className="p-4 sm:p-6">
          <h3 className="text-base sm:text-lg text-gray-900 mb-4 sm:mb-6">Endereço</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="md:col-span-2">
              <Label htmlFor="street">Rua</Label>
              <Input
                id="street"
                type="text"
                value={formData.street}
                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                placeholder="Nome da rua"
              />
            </div>
            <div>
              <Label htmlFor="number">Número</Label>
              <Input
                id="number"
                type="text"
                value={formData.number}
                onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                placeholder="Nº"
              />
            </div>
            <div>
              <Label htmlFor="complement">Complemento</Label>
              <Input
                id="complement"
                type="text"
                value={formData.complement}
                onChange={(e) => setFormData({ ...formData, complement: e.target.value })}
                placeholder="Apto, bloco, etc."
              />
            </div>
            <div>
              <Label htmlFor="neighborhood">Bairro</Label>
              <Input
                id="neighborhood"
                type="text"
                value={formData.neighborhood}
                onChange={(e) =>
                  setFormData({ ...formData, neighborhood: e.target.value })
                }
                placeholder="Bairro"
              />
            </div>
            <div>
              <Label htmlFor="zipCode">CEP</Label>
              <Input
                id="zipCode"
                type="text"
                value={formData.zipCode}
                onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                placeholder="00000-000"
              />
            </div>
            <div>
              <Label htmlFor="city">Cidade</Label>
              <Input
                id="city"
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="Cidade"
              />
            </div>
            <div>
              <Label htmlFor="state">Estado</Label>
              <Input
                id="state"
                type="text"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                placeholder="Estado"
              />
            </div>
            <div>
              <Label htmlFor="phone">Telefone</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="(11) 9999-9999"
              />
            </div>
            <div>
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@exemplo.com"
              />
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => navigate("/migrants")}>
            Cancelar
          </Button>
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
            <Save className="w-4 h-4 mr-2" />
            {isEditing ? "Atualizar" : "Salvar"}
          </Button>
        </div>
      </form>
    </div>
  );
}