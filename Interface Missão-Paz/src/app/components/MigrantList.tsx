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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link to="/" className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Central do Admin
            </Link>
          </div>
          <h2 className="text-xl sm:text-2xl text-gray-900">Lista de Migrantes</h2>
          <p className="text-sm sm:text-base text-gray-600 mt-1">
            Gerencie e visualize todos os migrantes cadastrados no sistema
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="search" className="block text-sm text-gray-700 mb-2">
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
            <label htmlFor="searchId" className="block text-sm text-gray-700 mb-2">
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
        <div className="p-4 sm:p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="text-base sm:text-lg text-gray-900">
              Resultados ({filteredMigrants.length})
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              {filteredMigrants.length} migrante(s) encontrado(s)
            </p>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block overflow-x-auto">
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

        {/* Mobile Card View */}
        <div className="lg:hidden divide-y divide-gray-100">
          {filteredMigrants.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              Nenhum migrante encontrado
            </div>
          ) : (
            filteredMigrants.map((migrant) => (
              <div key={migrant.id} className="p-4 hover:bg-gray-50">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs">{migrant.id}</Badge>
                    </div>
                    <h4 className="text-sm font-medium text-gray-900">{migrant.title}</h4>
                  </div>
                  <div className="flex gap-1">
                    <Link to={`/migrants/${migrant.id}`}>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Link to={`/migrants/${migrant.id}/edit`}>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">País:</span>
                    <span className="text-gray-900">{migrant.birthCountry}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Mãe:</span>
                    <span className="text-gray-900 truncate ml-2">{migrant.motherName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Nascimento:</span>
                    <span className="text-gray-900">{migrant.birthDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">1º Atendimento:</span>
                    <span className="text-gray-900">{migrant.firstServiceDate}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}