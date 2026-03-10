import { useState } from "react";
import { FileText, Download, Printer, FileSpreadsheet } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Reports() {
  const [reportType, setReportType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [page, setPage] = useState("1");

  const handleGenerate = () => {
    console.log("Generating report:", { reportType, startDate, endDate, page });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl sm:text-2xl text-gray-900">Relatórios</h2>
        <p className="text-sm sm:text-base text-gray-600 mt-1">
          Gere relatórios personalizados sobre os atendimentos
        </p>
      </div>

      {/* Report Configuration */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg text-gray-900 mb-4 sm:mb-6">Configuração do Relatório</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="lg:col-span-2">
            <Label htmlFor="reportType">Tipo de Relatório</Label>
            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o tipo de relatório" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="migrants-by-continent">
                  Origem dos Migrantes por Continente
                </SelectItem>
                <SelectItem value="migrants-by-country">
                  Migrantes por País de Origem
                </SelectItem>
                <SelectItem value="services-summary">Resumo de Atendimentos</SelectItem>
                <SelectItem value="financial-support">Apoio Material Financeiro</SelectItem>
                <SelectItem value="health-services">Atendimentos de Saúde</SelectItem>
                <SelectItem value="documentation-status">
                  Status de Documentação
                </SelectItem>
                <SelectItem value="demographics">Dados Demográficos</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="startDate">De</Label>
            <Input
              id="startDate"
              type="text"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              placeholder="DD/MM/AAAA"
            />
          </div>
          <div>
            <Label htmlFor="endDate">Até</Label>
            <Input
              id="endDate"
              type="text"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              placeholder="DD/MM/AAAA"
            />
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Label htmlFor="page">Página</Label>
              <Input
                id="page"
                type="number"
                value={page}
                onChange={(e) => setPage(e.target.value)}
                className="w-24"
                min="1"
              />
            </div>
            <Button
              onClick={handleGenerate}
              className="bg-blue-600 hover:bg-blue-700 mt-6"
            >
              <FileText className="w-4 h-4 mr-2" />
              Pesquisar
            </Button>
          </div>
        </div>
      </Card>

      {/* Export Options */}
      <Card className="p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Exportar Relatório</h3>
        <p className="text-sm text-gray-600 mb-4">
          Selecione um tipo de relatório e período acima e clique em pesquisar. Em seguida,
          escolha o formato de exportação desejado.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" disabled={!reportType}>
            <Download className="w-4 h-4 mr-2" />
            PDF
          </Button>
          <Button variant="outline" disabled={!reportType}>
            <FileSpreadsheet className="w-4 h-4 mr-2" />
            Excel
          </Button>
          <Button variant="outline" disabled={!reportType}>
            <FileText className="w-4 h-4 mr-2" />
            CSV
          </Button>
          <Button variant="outline" disabled={!reportType}>
            <Printer className="w-4 h-4 mr-2" />
            Imprimir
          </Button>
        </div>
      </Card>

      {/* Preview Area */}
      <Card className="p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Visualização</h3>
        <div className="min-h-[400px] bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">
              Selecione um tipo de relatório e clique em pesquisar para visualizar
            </p>
          </div>
        </div>
      </Card>

      {/* Available Reports Info */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h4 className="font-medium text-blue-900 mb-2">Relatórios Disponíveis</h4>
        <ul className="space-y-1 text-sm text-blue-800">
          <li>• Origem dos Migrantes por Continente - Estatísticas geográficas</li>
          <li>• Migrantes por País de Origem - Dados por nacionalidade</li>
          <li>• Resumo de Atendimentos - Visão geral dos serviços prestados</li>
          <li>• Apoio Material Financeiro - Histórico de apoios concedidos</li>
          <li>• Atendimentos de Saúde - Relatório de atendimentos médicos</li>
          <li>• Status de Documentação - Situação documental dos migrantes</li>
          <li>• Dados Demográficos - Análise demográfica da população atendida</li>
        </ul>
      </Card>
    </div>
  );
}