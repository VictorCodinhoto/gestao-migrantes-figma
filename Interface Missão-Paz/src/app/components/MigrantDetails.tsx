import { useNavigate, useParams, Link } from "react-router";
import { ArrowLeft, Edit, FileText, DollarSign, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { mockMigrants } from "../data/mockData";

export function MigrantDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const migrant = mockMigrants.find((m) => m.id === id);

  if (!migrant) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Migrante não encontrado</p>
        <Button className="mt-4" onClick={() => navigate("/migrants")}>
          Voltar para lista
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate("/migrants")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
              <h2 className="text-xl sm:text-2xl text-gray-900">{migrant.title}</h2>
              <Badge variant="outline" className="w-fit">ID: {migrant.id}</Badge>
            </div>
            <p className="text-sm sm:text-base text-gray-600 mt-1">
              Primeiro atendimento: {migrant.firstServiceDate}
            </p>
          </div>
        </div>
        <Link to={`/migrants/${id}/edit`} className="w-full sm:w-auto">
          <Button variant="outline" className="w-full sm:w-auto">
            <Edit className="w-4 h-4 mr-2" />
            Editar
          </Button>
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to={`/migrants/${id}/financial-support`}>
          <Card className="p-4 hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Apoio Material Financeiro</p>
                <p className="text-sm text-gray-500">Registrar apoio</p>
              </div>
            </div>
          </Card>
        </Link>
        <Link to={`/migrants/${id}/health`}>
          <Card className="p-4 hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Atendimento Saúde</p>
                <p className="text-sm text-gray-500">Registrar atendimento</p>
              </div>
            </div>
          </Card>
        </Link>
        <Card className="p-4 hover:bg-gray-50 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Serviço Social</p>
              <p className="text-sm text-gray-500">Ver histórico</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs with Details */}
      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
          <TabsTrigger value="personal" className="text-xs sm:text-sm">Dados Pessoais</TabsTrigger>
          <TabsTrigger value="address" className="text-xs sm:text-sm">Endereço</TabsTrigger>
          <TabsTrigger value="documents" className="text-xs sm:text-sm">Documentos</TabsTrigger>
          <TabsTrigger value="family" className="text-xs sm:text-sm">Família</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-4">
          <Card className="p-4 sm:p-6">
            <h3 className="text-base sm:text-lg text-gray-900 mb-4">Informações Pessoais</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoItem label="Sexo" value={migrant.gender} />
              <InfoItem label="Data de Nascimento" value={migrant.birthDate} />
              <InfoItem label="País de Nascimento" value={migrant.birthCountry} />
              <InfoItem label="Cidade de Nascimento" value={migrant.birthCity} />
              <InfoItem label="Estado/UF" value={migrant.birthState} />
              <InfoItem label="Estado Civil" value={migrant.civilStatus} />
              {migrant.religion && <InfoItem label="Religião" value={migrant.religion} />}
              {migrant.education && (
                <InfoItem label="Escolaridade" value={migrant.education} />
              )}
              {migrant.profession && <InfoItem label="Profissão" value={migrant.profession} />}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="address" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Endereço de Contato</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoItem
                label="Rua"
                value={migrant.address.street || "Não informado"}
                className="md:col-span-2"
              />
              <InfoItem label="Número" value={migrant.address.number || "Não informado"} />
              <InfoItem
                label="Complemento"
                value={migrant.address.complement || "Não informado"}
              />
              <InfoItem
                label="Bairro"
                value={migrant.address.neighborhood || "Não informado"}
              />
              <InfoItem label="CEP" value={migrant.address.zipCode || "Não informado"} />
              <InfoItem label="Cidade" value={migrant.address.city || "Não informado"} />
              <InfoItem label="Estado" value={migrant.address.state || "Não informado"} />
              <InfoItem label="Telefone" value={migrant.address.phone || "Não informado"} />
              <InfoItem label="E-mail" value={migrant.address.email || "Não informado"} />
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Documentação e Status Migratório
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {migrant.documentType && (
                <InfoItem label="Tipo de Documento" value={migrant.documentType} />
              )}
              {migrant.documentNumber && (
                <InfoItem
                  label="Número do Documento"
                  value={migrant.documentNumber}
                  className="md:col-span-2"
                />
              )}
              {migrant.documentationStatus && (
                <InfoItem
                  label="Situação da Documentação"
                  value={migrant.documentationStatus}
                />
              )}
              {migrant.politicalSocialCondition && (
                <InfoItem
                  label="Condição Político-Social"
                  value={migrant.politicalSocialCondition}
                  className="md:col-span-2"
                />
              )}
              {migrant.lastResidenceCountry && (
                <InfoItem
                  label="Último País de Residência"
                  value={migrant.lastResidenceCountry}
                />
              )}
              {migrant.entryLocation && (
                <InfoItem label="Local de Entrada" value={migrant.entryLocation} />
              )}
              {migrant.disembarkationDate && (
                <InfoItem label="Data de Desembarque" value={migrant.disembarkationDate} />
              )}
              {migrant.peopleTrafficking !== undefined && (
                <InfoItem
                  label="Tráfico de Pessoas"
                  value={migrant.peopleTrafficking > 0 ? "Sim" : "Não"}
                />
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="family" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Informações Familiares</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoItem label="Nome da Mãe" value={migrant.motherName} />
              <InfoItem
                label="Nome do Pai"
                value={migrant.fatherName || "Não informado"}
              />
              <InfoItem
                label="Nome do Cônjuge"
                value={migrant.spouseName || "Não informado"}
              />
              <InfoItem
                label="Número de filhos"
                value={migrant.numberOfChildren?.toString() || "0"}
              />
              {migrant.childrenInfo && (
                <InfoItem
                  label="Informações dos filhos"
                  value={migrant.childrenInfo}
                  className="md:col-span-2"
                />
              )}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function InfoItem({
  label,
  value,
  className = "",
}: {
  label: string;
  value: string | undefined;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="text-sm font-medium text-gray-500">{label}</dt>
      <dd className="mt-1 text-sm text-gray-900">{value || "—"}</dd>
    </div>
  );
}