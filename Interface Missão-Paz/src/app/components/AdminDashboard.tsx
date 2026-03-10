import { useState } from "react";
import { Link } from "react-router";
import {
  Users,
  FileText,
  Ticket,
  Package,
  Bell,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  ChevronRight,
  Search,
  Plus,
  Eye,
  Download,
  BarChart3,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Briefcase,
  ArrowRight,
  Star,
  Activity,
  ShieldCheck,
  Globe,
  GraduationCap,
  LogIn,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { CursosTab } from "./CursosTab";

// ── Mock Data ────────────────────────────────────────────────────────────────

const monthlyActivity = [
  { mes: "Out", migrantes: 38, chamados: 22, curriculos: 14 },
  { mes: "Nov", migrantes: 52, chamados: 31, curriculos: 19 },
  { mes: "Dez", migrantes: 44, chamados: 27, curriculos: 11 },
  { mes: "Jan", migrantes: 61, chamados: 35, curriculos: 23 },
  { mes: "Fev", migrantes: 55, chamados: 28, curriculos: 17 },
  { mes: "Mar", migrantes: 72, chamados: 41, curriculos: 29 },
];

const originCountries = [
  { name: "Angola", value: 38, color: "#3b82f6" },
  { name: "Venezuela", value: 22, color: "#8b5cf6" },
  { name: "Haiti", value: 18, color: "#06b6d4" },
  { name: "Síria", value: 12, color: "#f59e0b" },
  { name: "Outros", value: 10, color: "#94a3b8" },
];

const curriculos = [
  {
    id: "CV-001",
    nome: "Carlos Eduardo Mbeki",
    pais: "Angola",
    area: "Tecnologia da Informação",
    nivel: "Intermediário",
    data: "05/03/2026",
    status: "novo",
    email: "carlos.mbeki@email.com",
    telefone: "11 99812-3456",
  },
  {
    id: "CV-002",
    nome: "Amina Al-Hassan",
    pais: "Síria",
    area: "Enfermagem",
    nivel: "Avançado",
    data: "04/03/2026",
    status: "em_analise",
    email: "amina.hassan@email.com",
    telefone: "11 97234-8912",
  },
  {
    id: "CV-003",
    nome: "Jean-Pierre Dupont",
    pais: "Haiti",
    area: "Construção Civil",
    nivel: "Básico",
    data: "03/03/2026",
    status: "encaminhado",
    email: "jp.dupont@email.com",
    telefone: "11 98456-7890",
  },
  {
    id: "CV-004",
    nome: "María Fernanda López",
    pais: "Venezuela",
    area: "Educação",
    nivel: "Avançado",
    data: "02/03/2026",
    status: "encaminhado",
    email: "mf.lopez@email.com",
    telefone: "11 94321-5678",
  },
  {
    id: "CV-005",
    nome: "Kwame Asante",
    pais: "Gana",
    area: "Gastronomia",
    nivel: "Intermediário",
    data: "01/03/2026",
    status: "novo",
    email: "kwame.asante@email.com",
    telefone: "11 96789-0123",
  },
];

const alimentos = [
  {
    id: "AL-001",
    tipo: "Cesta Básica",
    quantidade: 120,
    minimo: 30,
    unidade: "unidades",
    doador: "Paróquia São José",
    dataValidade: "30/06/2026",
    status: "disponivel",
    categoria: "doacao",
  },
  {
    id: "AL-002",
    tipo: "Leite Integral",
    quantidade: 45,
    minimo: 20,
    unidade: "caixas (12un)",
    doador: "Supermercado Central",
    dataValidade: "15/04/2026",
    status: "baixo_estoque",
    categoria: "doacao",
  },
  {
    id: "AL-003",
    tipo: "Arroz (5kg)",
    quantidade: 8,
    minimo: 15,
    unidade: "sacos",
    doador: "—",
    dataValidade: "31/12/2026",
    status: "critico",
    categoria: "necessidade",
  },
  {
    id: "AL-004",
    tipo: "Fraldas (G)",
    quantidade: 32,
    minimo: 10,
    unidade: "pacotes",
    doador: "ONG Cuidar",
    dataValidade: "N/A",
    status: "disponivel",
    categoria: "doacao",
  },
  {
    id: "AL-005",
    tipo: "Feijão (1kg)",
    quantidade: 14,
    minimo: 20,
    unidade: "pacotes",
    doador: "—",
    dataValidade: "31/08/2026",
    status: "baixo_estoque",
    categoria: "necessidade",
  },
  {
    id: "AL-006",
    tipo: "Óleo de Soja",
    quantidade: 60,
    minimo: 15,
    unidade: "garrafas",
    doador: "Empresa XYZ",
    dataValidade: "30/09/2026",
    status: "disponivel",
    categoria: "doacao",
  },
];

const chamados = [
  {
    id: "CH-0041",
    titulo: "Solicitação de documentação emergencial",
    migrante: "ZOLA CALEMBA SIMAO",
    categoria: "Documentação",
    prioridade: "alta",
    status: "aberto",
    data: "05/03/2026",
    responsavel: "Ana Paula",
    descricao: "Necessita renovação urgente do RNM para manutenção do emprego.",
  },
  {
    id: "CH-0040",
    titulo: "Apoio psicológico — crise familiar",
    migrante: "IMPELIZA TCHILOLA SEVO",
    categoria: "Saúde Mental",
    prioridade: "alta",
    status: "em_atendimento",
    data: "04/03/2026",
    responsavel: "Dr. Paulo Ramos",
    descricao: "Situação de vulnerabilidade familiar identificada na triagem.",
  },
  {
    id: "CH-0039",
    titulo: "Encaminhamento para vaga de emprego",
    migrante: "JOÃO LUDIXO NAFTHALIN",
    categoria: "Emprego",
    prioridade: "media",
    status: "em_atendimento",
    data: "03/03/2026",
    responsavel: "Carlos Lima",
    descricao: "Migrante com experiência em construção civil busca recolocação.",
  },
  {
    id: "CH-0038",
    titulo: "Necessidade de cesta básica",
    migrante: "Rosa Maria Navarette",
    categoria: "Apoio Material",
    prioridade: "media",
    status: "resolvido",
    data: "02/03/2026",
    responsavel: "Maria Santos",
    descricao: "Família solicitou auxílio alimentar emergencial. Entregue.",
  },
  {
    id: "CH-0037",
    titulo: "Atendimento médico — dor intensa",
    migrante: "RAED KIYHEL FILS",
    categoria: "Saúde",
    prioridade: "alta",
    status: "resolvido",
    data: "28/02/2026",
    responsavel: "Dra. Clara Neves",
    descricao: "Encaminhado para UPA. Problema resolvido com tratamento.",
  },
  {
    id: "CH-0036",
    titulo: "Dúvidas sobre regularização",
    migrante: "María Fernanda López",
    categoria: "Documentação",
    prioridade: "baixa",
    status: "aberto",
    data: "27/02/2026",
    responsavel: "Não atribuído",
    descricao: "Migrante com dúvidas sobre processo de regularização.",
  },
];

const recentActivity = [
  { icon: Users, text: "Novo migrante cadastrado: Kwame Asante (Gana)", time: "há 12 min", color: "text-blue-600", bg: "bg-blue-50" },
  { icon: Ticket, text: "Chamado CH-0041 atualizado para alta prioridade", time: "há 35 min", color: "text-amber-600", bg: "bg-amber-50" },
  { icon: FileText, text: "Currículo recebido: Carlos Eduardo Mbeki", time: "há 1h", color: "text-purple-600", bg: "bg-purple-50" },
  { icon: Package, text: "Estoque crítico: Arroz (5kg) — apenas 8 sacos", time: "há 2h", color: "text-red-600", bg: "bg-red-50" },
  { icon: CheckCircle, text: "Chamado CH-0038 resolvido por Maria Santos", time: "há 3h", color: "text-green-600", bg: "bg-green-50" },
  { icon: Package, text: "Nova doação recebida: 120 cestas básicas", time: "há 5h", color: "text-green-600", bg: "bg-green-50" },
];

// ── Helper Components ─────────────────────────────────────────────────────────

function StatusBadgeCurriculo({ status }: { status: string }) {
  const map: Record<string, { label: string; className: string }> = {
    novo: { label: "Novo", className: "bg-blue-100 text-blue-700 border-blue-200" },
    em_analise: { label: "Em Análise", className: "bg-amber-100 text-amber-700 border-amber-200" },
    encaminhado: { label: "Encaminhado", className: "bg-green-100 text-green-700 border-green-200" },
  };
  const s = map[status] ?? { label: status, className: "bg-gray-100 text-gray-600" };
  return <span className={`px-2 py-0.5 rounded-full text-xs border ${s.className}`}>{s.label}</span>;
}

function StatusBadgeAlimento({ status }: { status: string }) {
  const map: Record<string, { label: string; className: string; icon: React.ReactNode }> = {
    disponivel: { label: "Disponível", className: "bg-green-100 text-green-700 border-green-200", icon: <CheckCircle className="w-3 h-3" /> },
    baixo_estoque: { label: "Baixo Estoque", className: "bg-amber-100 text-amber-700 border-amber-200", icon: <AlertCircle className="w-3 h-3" /> },
    critico: { label: "Crítico", className: "bg-red-100 text-red-700 border-red-200", icon: <XCircle className="w-3 h-3" /> },
  };
  const s = map[status] ?? { label: status, className: "bg-gray-100 text-gray-600", icon: null };
  return (
    <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border ${s.className}`}>
      {s.icon}{s.label}
    </span>
  );
}

function PrioridadeBadge({ prioridade }: { prioridade: string }) {
  const map: Record<string, string> = {
    alta: "bg-red-100 text-red-700 border-red-200",
    media: "bg-amber-100 text-amber-700 border-amber-200",
    baixa: "bg-gray-100 text-gray-600 border-gray-200",
  };
  const labels: Record<string, string> = { alta: "Alta", media: "Média", baixa: "Baixa" };
  return <span className={`px-2 py-0.5 rounded-full text-xs border ${map[prioridade] ?? ""}`}>{labels[prioridade] ?? prioridade}</span>;
}

function StatusBadgeChamado({ status }: { status: string }) {
  const map: Record<string, { label: string; className: string }> = {
    aberto: { label: "Aberto", className: "bg-blue-100 text-blue-700 border-blue-200" },
    em_atendimento: { label: "Em Atendimento", className: "bg-amber-100 text-amber-700 border-amber-200" },
    resolvido: { label: "Resolvido", className: "bg-green-100 text-green-700 border-green-200" },
  };
  const s = map[status] ?? { label: status, className: "bg-gray-100 text-gray-600" };
  return <span className={`px-2 py-0.5 rounded-full text-xs border ${s.className}`}>{s.label}</span>;
}

// ── Main Component ────────────────────────────────────────────────────────────

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"curriculos" | "alimentos" | "chamados" | "cursos">("chamados");
  const [searchCurriculos, setSearchCurriculos] = useState("");
  const [searchChamados, setSearchChamados] = useState("");

  const today = new Date().toLocaleDateString("pt-BR", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  const totalAbertos = chamados.filter((c) => c.status === "aberto").length;
  const totalAtendimento = chamados.filter((c) => c.status === "em_atendimento").length;
  const totalResolvidos = chamados.filter((c) => c.status === "resolvido").length;
  const totalNovosCV = curriculos.filter((c) => c.status === "novo").length;
  const criticoAlimentos = alimentos.filter((a) => a.status === "critico").length;

  const filteredCurriculos = curriculos.filter((c) =>
    c.nome.toLowerCase().includes(searchCurriculos.toLowerCase()) ||
    c.area.toLowerCase().includes(searchCurriculos.toLowerCase())
  );

  const filteredChamados = chamados.filter((c) =>
    c.titulo.toLowerCase().includes(searchChamados.toLowerCase()) ||
    c.migrante.toLowerCase().includes(searchChamados.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* ── Botão temporário para acessar login ────────────────────── */}
      <Link to="/login">
        <Button variant="outline" className="w-full border-2 border-dashed border-blue-300 bg-blue-50 hover:bg-blue-100 text-blue-700 gap-2">
          <LogIn className="w-4 h-4" />
          Acessar página login
        </Button>
      </Link>

      {/* ── Welcome Header ──────────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-blue-200 text-sm capitalize">{today}</p>
            <h1 className="text-2xl mt-1 text-white">Bom dia, Administrador</h1>
            <p className="text-blue-200 mt-1">
              Central de gestão — Sistema de Atendimento ao Migrante
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/migrants">
              <Button className="bg-white text-blue-700 hover:bg-blue-50 gap-2 shadow">
                <Users className="w-4 h-4" />
                Gestão de Migrantes
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/reports">
              <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 gap-2">
                <BarChart3 className="w-4 h-4" />
                Relatórios
              </Button>
            </Link>
          </div>
        </div>

        {/* Alert strip */}
        {(totalAbertos > 0 || criticoAlimentos > 0) && (
          <div className="mt-4 flex flex-wrap gap-3">
            {totalAbertos > 0 && (
              <div className="flex items-center gap-2 bg-white/15 rounded-lg px-3 py-1.5 text-sm">
                <Bell className="w-4 h-4 text-amber-300" />
                <span>{totalAbertos} chamado{totalAbertos > 1 ? "s" : ""} aberto{totalAbertos > 1 ? "s" : ""} aguardando atribuição</span>
              </div>
            )}
            {criticoAlimentos > 0 && (
              <div className="flex items-center gap-2 bg-white/15 rounded-lg px-3 py-1.5 text-sm">
                <AlertCircle className="w-4 h-4 text-red-300" />
                <span>{criticoAlimentos} item{criticoAlimentos > 1 ? "s" : ""} em estoque crítico</span>
              </div>
            )}
            {totalNovosCV > 0 && (
              <div className="flex items-center gap-2 bg-white/15 rounded-lg px-3 py-1.5 text-sm">
                <FileText className="w-4 h-4 text-green-300" />
                <span>{totalNovosCV} currículo{totalNovosCV > 1 ? "s" : ""} novo{totalNovosCV > 1 ? "s" : ""} para analisar</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── KPI Cards ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <span className="flex items-center gap-1 text-xs text-green-600">
                <TrendingUp className="w-3 h-3" /> +12%
              </span>
            </div>
            <p className="text-2xl text-gray-900">74.618</p>
            <p className="text-sm text-gray-500 mt-0.5">Total de Migrantes</p>
            <Link to="/migrants" className="mt-2 flex items-center gap-1 text-xs text-blue-600 hover:underline">
              Ver todos <ChevronRight className="w-3 h-3" />
            </Link>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              <span className="flex items-center gap-1 text-xs text-green-600">
                <TrendingUp className="w-3 h-3" /> +8%
              </span>
            </div>
            <p className="text-2xl text-gray-900">29</p>
            <p className="text-sm text-gray-500 mt-0.5">Currículos este mês</p>
            <button
              onClick={() => setActiveTab("curriculos")}
              className="mt-2 flex items-center gap-1 text-xs text-purple-600 hover:underline"
            >
              {totalNovosCV} novos <ChevronRight className="w-3 h-3" />
            </button>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                <Ticket className="w-5 h-5 text-amber-600" />
              </div>
              <span className="flex items-center gap-1 text-xs text-red-500">
                <TrendingUp className="w-3 h-3" /> +3
              </span>
            </div>
            <p className="text-2xl text-gray-900">{totalAbertos + totalAtendimento}</p>
            <p className="text-sm text-gray-500 mt-0.5">Chamados ativos</p>
            <button
              onClick={() => setActiveTab("chamados")}
              className="mt-2 flex items-center gap-1 text-xs text-amber-600 hover:underline"
            >
              {totalAbertos} sem responsável <ChevronRight className="w-3 h-3" />
            </button>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-green-600" />
              </div>
              <span className="flex items-center gap-1 text-xs text-red-500">
                <TrendingDown className="w-3 h-3" /> {criticoAlimentos} crítico{criticoAlimentos > 1 ? "s" : ""}
              </span>
            </div>
            <p className="text-2xl text-gray-900">{alimentos.length}</p>
            <p className="text-sm text-gray-500 mt-0.5">Itens no estoque</p>
            <button
              onClick={() => setActiveTab("alimentos")}
              className="mt-2 flex items-center gap-1 text-xs text-green-600 hover:underline"
            >
              Ver estoque <ChevronRight className="w-3 h-3" />
            </button>
          </CardContent>
        </Card>
      </div>

      {/* ── Charts Row ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Area Chart */}
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader className="border-b border-gray-100 pb-4">
            <CardTitle className="text-gray-800">Atividade dos Últimos 6 Meses</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={monthlyActivity} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMig" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorCha" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorCur" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="mes" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                  labelStyle={{ color: "#374151" }}
                />
                <Area type="monotone" dataKey="migrantes" name="Migrantes" stroke="#3b82f6" strokeWidth={2} fill="url(#colorMig)" />
                <Area type="monotone" dataKey="chamados" name="Chamados" stroke="#f59e0b" strokeWidth={2} fill="url(#colorCha)" />
                <Area type="monotone" dataKey="curriculos" name="Currículos" stroke="#8b5cf6" strokeWidth={2} fill="url(#colorCur)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="border-b border-gray-100 pb-4">
            <CardTitle className="text-gray-800">Países de Origem</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={originCountries} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {originCountries.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {originCountries.map((c) => (
                <div key={c.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                    <span className="text-sm text-gray-600">{c.name}</span>
                  </div>
                  <span className="text-sm text-gray-800">{c.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── Main Modules Tabs ────────────────────────────────────────── */}
      <Card className="border-0 shadow-sm">
        {/* Tab Bar */}
        <div className="flex border-b border-gray-100 px-2 pt-2 overflow-x-auto">
          {(
            [
              { key: "chamados", label: "Chamados", icon: Ticket, count: totalAbertos + totalAtendimento, color: "text-amber-600" },
              { key: "curriculos", label: "Currículos", icon: FileText, count: totalNovosCV, color: "text-purple-600" },
              { key: "alimentos", label: "Alimentos & Estoque", icon: Package, count: criticoAlimentos, countColor: "bg-red-500", color: "text-green-600" },
              { key: "cursos", label: "Cursos", icon: GraduationCap, count: 0, color: "text-indigo-600" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors text-sm mr-1 ${
                activeTab === tab.key
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {tab.count > 0 && (
                <span className={`px-1.5 py-0.5 rounded-full text-white text-xs ${tab.countColor ?? "bg-blue-600"}`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── Chamados Tab ─────────────────────────────────────────── */}
        {activeTab === "chamados" && (
          <div className="p-4 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex gap-4">
                <div className="text-center">
                  <p className="text-xl text-blue-700">{totalAbertos}</p>
                  <p className="text-xs text-gray-500">Abertos</p>
                </div>
                <div className="w-px bg-gray-200" />
                <div className="text-center">
                  <p className="text-xl text-amber-600">{totalAtendimento}</p>
                  <p className="text-xs text-gray-500">Em atendimento</p>
                </div>
                <div className="w-px bg-gray-200" />
                <div className="text-center">
                  <p className="text-xl text-green-600">{totalResolvidos}</p>
                  <p className="text-xs text-gray-500">Resolvidos</p>
                </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Buscar chamado..."
                    value={searchChamados}
                    onChange={(e) => setSearchChamados(e.target.value)}
                    className="pl-9 h-9 text-sm"
                  />
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 gap-1.5">
                  <Plus className="w-3.5 h-3.5" /> Novo
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              {filteredChamados.map((chamado) => (
                <div
                  key={chamado.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 p-3.5 rounded-xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50/30 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-gray-400 font-mono">{chamado.id}</span>
                      <PrioridadeBadge prioridade={chamado.prioridade} />
                      <StatusBadgeChamado status={chamado.status} />
                      <Badge variant="outline" className="text-xs">{chamado.categoria}</Badge>
                    </div>
                    <p className="text-sm text-gray-800 mt-1 truncate">{chamado.titulo}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Users className="w-3 h-3" /> {chamado.migrante}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {chamado.data}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-gray-500 hidden lg:block">
                      {chamado.responsavel !== "Não atribuído"
                        ? chamado.responsavel
                        : <span className="text-red-500">Sem responsável</span>}
                    </span>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Currículos Tab ───────────────────────────────────────── */}
        {activeTab === "curriculos" && (
          <div className="p-4 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <p className="text-sm text-gray-600">
                <span className="text-purple-700">{totalNovosCV} currículos novos</span> aguardando análise
              </p>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Buscar currículo..."
                    value={searchCurriculos}
                    onChange={(e) => setSearchCurriculos(e.target.value)}
                    className="pl-9 h-9 text-sm"
                  />
                </div>
                <Button size="sm" variant="outline" className="gap-1.5 h-9">
                  <Download className="w-3.5 h-3.5" /> Exportar
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              {filteredCurriculos.map((cv) => (
                <div
                  key={cv.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 p-3.5 rounded-xl border border-gray-100 hover:border-purple-100 hover:bg-purple-50/20 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
                    <span className="text-purple-700 text-sm">{cv.nome.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm text-gray-800">{cv.nome}</p>
                      <StatusBadgeCurriculo status={cv.status} />
                    </div>
                    <div className="flex items-center gap-3 mt-1 flex-wrap">
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Globe className="w-3 h-3" /> {cv.pais}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Briefcase className="w-3 h-3" /> {cv.area}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Star className="w-3 h-3" /> {cv.nivel}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {cv.data}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-1 flex-wrap">
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {cv.email}
                      </span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {cv.telefone}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button variant="outline" size="sm" className="h-8 text-xs">
                      Analisar
                    </Button>
                    <Button size="sm" className="h-8 text-xs bg-purple-600 hover:bg-purple-700">
                      Encaminhar
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Alimentos Tab ────────────────────────────────────────── */}
        {activeTab === "alimentos" && (
          <div className="p-4 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex gap-4">
                <div className="text-center">
                  <p className="text-xl text-green-600">{alimentos.filter(a => a.status === "disponivel").length}</p>
                  <p className="text-xs text-gray-500">Disponível</p>
                </div>
                <div className="w-px bg-gray-200" />
                <div className="text-center">
                  <p className="text-xl text-amber-600">{alimentos.filter(a => a.status === "baixo_estoque").length}</p>
                  <p className="text-xs text-gray-500">Baixo estoque</p>
                </div>
                <div className="w-px bg-gray-200" />
                <div className="text-center">
                  <p className="text-xl text-red-600">{criticoAlimentos}</p>
                  <p className="text-xs text-gray-500">Crítico</p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <Button size="sm" variant="outline" className="gap-1.5 h-9">
                  <Plus className="w-3.5 h-3.5" /> Registrar Doação
                </Button>
                <Button size="sm" className="bg-green-600 hover:bg-green-700 gap-1.5 h-9">
                  <Package className="w-3.5 h-3.5" /> Nova Necessidade
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {alimentos.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-xl border transition-colors ${
                    item.status === "critico"
                      ? "border-red-200 bg-red-50"
                      : item.status === "baixo_estoque"
                      ? "border-amber-200 bg-amber-50"
                      : "border-gray-100 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-sm text-gray-800">{item.tipo}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{item.id}</p>
                    </div>
                    <StatusBadgeAlimento status={item.status} />
                  </div>

                  {/* Progress bar */}
                  <div className="my-3">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>{item.quantidade} {item.unidade}</span>
                      <span>Mín: {item.minimo}</span>
                    </div>
                    <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          item.status === "critico" ? "bg-red-500" :
                          item.status === "baixo_estoque" ? "bg-amber-500" : "bg-green-500"
                        }`}
                        style={{ width: `${Math.min((item.quantidade / (item.minimo * 3)) * 100, 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className={`px-1.5 py-0.5 rounded text-xs ${item.categoria === "doacao" ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"}`}>
                      {item.categoria === "doacao" ? "Doação" : "Necessidade"}
                    </span>
                    {item.doador !== "—" && <span className="truncate ml-2">{item.doador}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Cursos Tab ───────────────────────────────────────────── */}
        {activeTab === "cursos" && <CursosTab />}
      </Card>

      {/* ── Bottom Row ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Activity */}
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader className="border-b border-gray-100 pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-gray-800 flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-600" /> Atividade Recente
              </CardTitle>
              <span className="text-xs text-gray-400">Hoje</span>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="space-y-3">
              {recentActivity.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${item.bg}`}>
                    <item.icon className={`w-4 h-4 ${item.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700">{item.text}</p>
                    <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" /> {item.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Insights & Quick Access */}
        <div className="space-y-4">
          {/* Quick Access */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="border-b border-gray-100 pb-4">
              <CardTitle className="text-gray-800">Acesso Rápido</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-2">
              <Link to="/migrants/new">
                <div className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer group">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <Plus className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm text-gray-700">Cadastrar Migrante</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
                </div>
              </Link>
              <Link to="/migrants">
                <div className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer group">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center group-hover:bg-indigo-200 transition-colors">
                    <Users className="w-4 h-4 text-indigo-600" />
                  </div>
                  <span className="text-sm text-gray-700">Lista de Migrantes</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
                </div>
              </Link>
              <Link to="/reports">
                <div className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer group">
                  <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center group-hover:bg-teal-200 transition-colors">
                    <BarChart3 className="w-4 h-4 text-teal-600" />
                  </div>
                  <span className="text-sm text-gray-700">Relatórios</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
                </div>
              </Link>
              <div className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer group">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                  <Package className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">Registrar Doação</span>
                <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
              </div>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="border-b border-gray-100 pb-4">
              <CardTitle className="text-gray-800 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-600" /> Status do Sistema
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-2.5">
              {[
                { label: "Banco de Dados", status: "online" },
                { label: "Módulo Migrantes", status: "online" },
                { label: "Módulo Saúde", status: "online" },
                { label: "Módulo Financeiro", status: "online" },
                { label: "Backup Automático", status: "online" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{item.label}</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-green-600">Online</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}