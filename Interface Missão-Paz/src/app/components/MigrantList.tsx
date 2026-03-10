import { useState } from "react";
import { Link } from "react-router";
import { Search, Eye, Edit, ChevronDown, ArrowLeft } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { mockMigrants } from "../data/mockData";

export function MigrantList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchId, setSearchId] = useState("");

  const filteredMigrants = mockMigrants.filter((migrant) => {
    const matchesName = migrant.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesId = searchId ? migrant.id.includes(searchId) : true;
    return matchesName && matchesId;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link to="/" className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Central do Admin
            </Link>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900">Lista de Migrantes</h2>
          <p className="text-gray-600 mt-1">
            Gerencie e visualize todos os migrantes cadastrados no sistema
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
              Buscar por nome
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                id="search"
                type="text"
                placeholder="Digite o nome do migrante..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div>
            <label htmlFor="searchId" className="block text-sm font-medium text-gray-700 mb-2">
              Buscar por ID
            </label>
            <Input
              id="searchId"
              type="text"
              placeholder="ID"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
            />
          </div>
        </div>
      </Card>

      {/* Results Card */}
      <Card>
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">
              Resultados ({filteredMigrants.length})
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              {filteredMigrants.length} migrante(s) encontrado(s)
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">ID</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead>País de Nascimento</TableHead>
                <TableHead>Nome da Mãe</TableHead>
                <TableHead>Data de Nascimento</TableHead>
                <TableHead>Primeiro Atendimento</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMigrants.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12 text-gray-500">
                    Nenhum migrante encontrado
                  </TableCell>
                </TableRow>
              ) : (
                filteredMigrants.map((migrant) => (
                  <TableRow key={migrant.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium">
                      <Badge variant="outline">{migrant.id}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">{migrant.title}</TableCell>
                    <TableCell>{migrant.birthCountry}</TableCell>
                    <TableCell>{migrant.motherName}</TableCell>
                    <TableCell>{migrant.birthDate}</TableCell>
                    <TableCell className="text-gray-600 text-sm">
                      {migrant.firstServiceDate}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link to={`/migrants/${migrant.id}`}>
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Link to={`/migrants/${migrant.id}/edit`}>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}