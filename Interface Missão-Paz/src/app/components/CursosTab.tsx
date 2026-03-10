import { useState } from "react";
import {
  Folder,
  FolderOpen,
  Play,
  FileText,
  Download,
  Clock,
  Eye,
  ChevronRight,
  ChevronLeft,
  Search,
  BookOpen,
  Video,
  Film,
  LayoutGrid,
  List,
  Lock,
  CheckCircle,
  Upload,
  Plus,
  X,
  Languages,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";

// ── Types ────────────────────────────────────────────────────────────────────

type VideoItem = {
  id: string;
  titulo: string;
  descricao: string;
  duracao: string;
  nivel: "Iniciante" | "Intermediário" | "Avançado";
  aula: number;
  modulo: string;
  assistido: boolean;
  thumbnail: string;
  tags: string[];
  dataUpload: string;
};

type ExercicioItem = {
  id: string;
  titulo: string;
  descricao: string;
  paginas: number;
  nivel: "Iniciante" | "Intermediário" | "Avançado";
  modulo: string;
  tipo: "Gramática" | "Vocabulário" | "Pronúncia" | "Leitura" | "Escrita" | "Conversação";
  dataUpload: string;
  baixado: boolean;
};

type Folder = {
  id: string;
  nome: string;
  icone: string;
  cor: string;
  bgCor: string;
  descricao: string;
  totalVideos: number;
  totalExercicios: number;
};

// ── Mock Data ─────────────────────────────────────────────────────────────────

const folders: Folder[] = [
  {
    id: "portugues",
    nome: "Português",
    icone: "🇧🇷",
    cor: "text-green-700",
    bgCor: "bg-green-50 border-green-200",
    descricao: "Aulas de Língua Portuguesa para migrantes — do básico ao avançado",
    totalVideos: 12,
    totalExercicios: 8,
  },
  {
    id: "integracao",
    nome: "Integração Cultural",
    icone: "🌍",
    cor: "text-blue-700",
    bgCor: "bg-blue-50 border-blue-200",
    descricao: "Cultura, costumes e vida cotidiana no Brasil",
    totalVideos: 6,
    totalExercicios: 4,
  },
  {
    id: "direitos",
    nome: "Direitos e Cidadania",
    icone: "⚖️",
    cor: "text-purple-700",
    bgCor: "bg-purple-50 border-purple-200",
    descricao: "Direitos dos migrantes, documentação e acesso a serviços",
    totalVideos: 5,
    totalExercicios: 3,
  },
];

const videos: VideoItem[] = [
  {
    id: "V-001",
    titulo: "Introdução ao Português Brasileiro",
    descricao: "Apresentação do curso, fonética básica e as primeiras palavras e expressões do cotidiano.",
    duracao: "18:42",
    nivel: "Iniciante",
    aula: 1,
    modulo: "Módulo 1 — Fundamentos",
    assistido: true,
    thumbnail: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400&h=220&fit=crop",
    tags: ["fonética", "introdução", "saudações"],
    dataUpload: "10/01/2026",
  },
  {
    id: "V-002",
    titulo: "Números, Datas e Horas",
    descricao: "Aprenda a contar, dizer datas de nascimento e comunicar horários em português.",
    duracao: "22:15",
    nivel: "Iniciante",
    aula: 2,
    modulo: "Módulo 1 — Fundamentos",
    assistido: true,
    thumbnail: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=220&fit=crop",
    tags: ["números", "datas", "horas"],
    dataUpload: "10/01/2026",
  },
  {
    id: "V-003",
    titulo: "Família e Pessoas — Vocabulário",
    descricao: "Vocabulário essencial sobre membros da família, pronomes pessoais e adjetivos descritivos.",
    duracao: "25:08",
    nivel: "Iniciante",
    aula: 3,
    modulo: "Módulo 1 — Fundamentos",
    assistido: false,
    thumbnail: "https://images.unsplash.com/photo-1511895426328-dc8714191011?w=400&h=220&fit=crop",
    tags: ["família", "pronomes", "vocabulário"],
    dataUpload: "15/01/2026",
  },
  {
    id: "V-004",
    titulo: "Verbos no Presente — Ser e Estar",
    descricao: "A diferença fundamental entre ser e estar, conjugações e exemplos práticos no dia a dia.",
    duracao: "31:20",
    nivel: "Iniciante",
    aula: 4,
    modulo: "Módulo 2 — Gramática Básica",
    assistido: false,
    thumbnail: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&h=220&fit=crop",
    tags: ["verbos", "ser", "estar", "gramática"],
    dataUpload: "20/01/2026",
  },
  {
    id: "V-005",
    titulo: "Conversas do Cotidiano — Mercado e Compras",
    descricao: "Diálogos simulados em situações práticas: fazer compras, perguntar preços e se localizar.",
    duracao: "28:45",
    nivel: "Iniciante",
    aula: 5,
    modulo: "Módulo 2 — Gramática Básica",
    assistido: false,
    thumbnail: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=220&fit=crop",
    tags: ["conversação", "compras", "cotidiano"],
    dataUpload: "25/01/2026",
  },
  {
    id: "V-006",
    titulo: "Verbos no Passado — Pretérito Perfeito",
    descricao: "Como falar sobre eventos passados: conjugações regulares e os verbos irregulares mais usados.",
    duracao: "35:10",
    nivel: "Intermediário",
    aula: 6,
    modulo: "Módulo 3 — Nível Intermediário",
    assistido: false,
    thumbnail: "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=400&h=220&fit=crop",
    tags: ["passado", "pretérito", "verbos"],
    dataUpload: "01/02/2026",
  },
  {
    id: "V-007",
    titulo: "Leitura e Interpretação de Textos",
    descricao: "Estratégias de leitura, vocabulário em contexto e compreensão de documentos oficiais.",
    duracao: "40:22",
    nivel: "Intermediário",
    aula: 7,
    modulo: "Módulo 3 — Nível Intermediário",
    assistido: false,
    thumbnail: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=220&fit=crop",
    tags: ["leitura", "interpretação", "documentos"],
    dataUpload: "05/02/2026",
  },
  {
    id: "V-008",
    titulo: "Redação Formal — Cartas e E-mails",
    descricao: "Como redigir cartas de apresentação, e-mails profissionais e documentos formais em português.",
    duracao: "38:55",
    nivel: "Intermediário",
    aula: 8,
    modulo: "Módulo 3 — Nível Intermediário",
    assistido: false,
    thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=220&fit=crop",
    tags: ["escrita", "formal", "cartas"],
    dataUpload: "10/02/2026",
  },
  {
    id: "V-009",
    titulo: "Gírias e Expressões Idiomáticas",
    descricao: "As expressões mais comuns do português informal brasileiro que você ouvirá no trabalho e na rua.",
    duracao: "24:30",
    nivel: "Intermediário",
    aula: 9,
    modulo: "Módulo 4 — Linguagem Informal",
    assistido: false,
    thumbnail: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=400&h=220&fit=crop",
    tags: ["gírias", "informal", "expressões"],
    dataUpload: "15/02/2026",
  },
  {
    id: "V-010",
    titulo: "Pronúncia Avançada e Sotaques Regionais",
    descricao: "Diferenças de pronúncia entre regiões do Brasil e como se fazer entender em qualquer contexto.",
    duracao: "29:15",
    nivel: "Avançado",
    aula: 10,
    modulo: "Módulo 5 — Aperfeiçoamento",
    assistido: false,
    thumbnail: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=220&fit=crop",
    tags: ["pronúncia", "sotaque", "avançado"],
    dataUpload: "20/02/2026",
  },
  {
    id: "V-011",
    titulo: "Vocabulário do Mercado de Trabalho",
    descricao: "Termos técnicos, etiqueta profissional e como se comunicar em entrevistas de emprego.",
    duracao: "33:48",
    nivel: "Avançado",
    aula: 11,
    modulo: "Módulo 5 — Aperfeiçoamento",
    assistido: false,
    thumbnail: "https://images.unsplash.com/photo-1521791055366-0d553872952f?w=400&h=220&fit=crop",
    tags: ["trabalho", "profissional", "vocabulário"],
    dataUpload: "25/02/2026",
  },
  {
    id: "V-012",
    titulo: "Português para Saúde — Consultório e Hospital",
    descricao: "Como descrever sintomas, entender diagnósticos e se comunicar com profissionais de saúde.",
    duracao: "27:02",
    nivel: "Avançado",
    aula: 12,
    modulo: "Módulo 5 — Aperfeiçoamento",
    assistido: false,
    thumbnail: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=400&h=220&fit=crop",
    tags: ["saúde", "hospital", "médico"],
    dataUpload: "01/03/2026",
  },
];

const exercicios: ExercicioItem[] = [
  {
    id: "EX-001",
    titulo: "Lista de Exercícios 01 — Alfabeto e Fonética",
    descricao: "Exercícios de reconhecimento de letras, sons e pronúncia correta do alfabeto português.",
    paginas: 4,
    nivel: "Iniciante",
    modulo: "Módulo 1 — Fundamentos",
    tipo: "Pronúncia",
    dataUpload: "10/01/2026",
    baixado: true,
  },
  {
    id: "EX-002",
    titulo: "Lista de Exercícios 02 — Números e Datas",
    descricao: "Prática de escrita e leitura de números ordinais, cardinais, datas e expressões de tempo.",
    paginas: 5,
    nivel: "Iniciante",
    modulo: "Módulo 1 — Fundamentos",
    tipo: "Vocabulário",
    dataUpload: "11/01/2026",
    baixado: true,
  },
  {
    id: "EX-003",
    titulo: "Lista de Exercícios 03 — Família e Pronomes",
    descricao: "Complete as frases, combine colunas e produza texto descrevendo sua família.",
    paginas: 6,
    nivel: "Iniciante",
    modulo: "Módulo 1 — Fundamentos",
    tipo: "Gramática",
    dataUpload: "15/01/2026",
    baixado: false,
  },
  {
    id: "EX-004",
    titulo: "Lista de Exercícios 04 — Verbo Ser e Estar",
    descricao: "50 exercícios de fixação com gabarito: escolha a forma correta, complete e reescreva frases.",
    paginas: 8,
    nivel: "Iniciante",
    modulo: "Módulo 2 — Gramática Básica",
    tipo: "Gramática",
    dataUpload: "20/01/2026",
    baixado: false,
  },
  {
    id: "EX-005",
    titulo: "Lista de Exercícios 05 — Diálogos do Cotidiano",
    descricao: "Crie diálogos a partir de situações do cotidiano: supermercado, farmácia e transporte.",
    paginas: 5,
    nivel: "Iniciante",
    modulo: "Módulo 2 — Gramática Básica",
    tipo: "Conversação",
    dataUpload: "26/01/2026",
    baixado: false,
  },
  {
    id: "EX-006",
    titulo: "Lista de Exercícios 06 — Pretérito Perfeito",
    descricao: "Conjugação de verbos regulares e irregulares no passado com narrativas e produção textual.",
    paginas: 7,
    nivel: "Intermediário",
    modulo: "Módulo 3 — Nível Intermediário",
    tipo: "Gramática",
    dataUpload: "02/02/2026",
    baixado: false,
  },
  {
    id: "EX-007",
    titulo: "Lista de Exercícios 07 — Interpretação de Texto",
    descricao: "Textos informativos com questões de múltipla escolha, verdadeiro/falso e produção escrita.",
    paginas: 10,
    nivel: "Intermediário",
    modulo: "Módulo 3 — Nível Intermediário",
    tipo: "Leitura",
    dataUpload: "06/02/2026",
    baixado: false,
  },
  {
    id: "EX-008",
    titulo: "Lista de Exercícios 08 — Redação Formal",
    descricao: "Modelos e exercícios para escrever carta de apresentação, e-mail formal e requerimentos.",
    paginas: 9,
    nivel: "Intermediário",
    modulo: "Módulo 3 — Nível Intermediário",
    tipo: "Escrita",
    dataUpload: "11/02/2026",
    baixado: false,
  },
];

// ── Helper ────────────────────────────────────────────────────────────────────

const nivelColor: Record<string, string> = {
  Iniciante: "bg-green-100 text-green-700 border-green-200",
  Intermediário: "bg-amber-100 text-amber-700 border-amber-200",
  Avançado: "bg-purple-100 text-purple-700 border-purple-200",
};

const tipoColor: Record<string, string> = {
  Gramática: "bg-blue-100 text-blue-700",
  Vocabulário: "bg-teal-100 text-teal-700",
  Pronúncia: "bg-pink-100 text-pink-700",
  Leitura: "bg-orange-100 text-orange-700",
  Escrita: "bg-indigo-100 text-indigo-700",
  Conversação: "bg-lime-100 text-lime-700",
};

// ── VideoPlayer Modal ─────────────────────────────────────────────────────────

function VideoPlayerModal({ video, onClose }: { video: VideoItem; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden">
        {/* Simulated video player */}
        <div className="relative bg-gray-900 aspect-video flex items-center justify-center">
          <img
            src={video.thumbnail}
            alt={video.titulo}
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
              <Play className="w-8 h-8 text-white ml-1" />
            </div>
            <p className="text-white text-sm opacity-80">Reprodução simulada</p>
          </div>
          {/* Fake progress bar */}
          <div className="absolute bottom-0 left-0 right-0 px-4 pb-3">
            <div className="flex items-center gap-2">
              <span className="text-white/70 text-xs">00:00</span>
              <div className="flex-1 h-1 bg-white/30 rounded-full">
                <div className="w-0 h-full bg-white rounded-full" />
              </div>
              <span className="text-white/70 text-xs">{video.duracao}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-gray-500 mb-1">{video.modulo} · Aula {video.aula}</p>
              <h3 className="text-gray-900">{video.titulo}</h3>
              <p className="text-sm text-gray-500 mt-1">{video.descricao}</p>
            </div>
            <span className={`shrink-0 px-2 py-0.5 rounded-full text-xs border ${nivelColor[video.nivel]}`}>
              {video.nivel}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            {video.tags.map(t => (
              <span key={t} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs">#{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Folder Content (Português) ────────────────────────────────────────────────

function PortuguesFolder({ onBack }: { onBack: () => void }) {
  const [innerTab, setInnerTab] = useState<"videos" | "exercicios">("videos");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNivel, setSelectedNivel] = useState<string>("todos");
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [selectedModulo, setSelectedModulo] = useState<string>("todos");

  const modulos = Array.from(new Set(videos.map(v => v.modulo)));
  const modulosEx = Array.from(new Set(exercicios.map(e => e.modulo)));

  const filteredVideos = videos.filter(v => {
    const matchSearch = v.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.descricao.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.tags.some(t => t.includes(searchQuery.toLowerCase()));
    const matchNivel = selectedNivel === "todos" || v.nivel === selectedNivel;
    const matchModulo = selectedModulo === "todos" || v.modulo === selectedModulo;
    return matchSearch && matchNivel && matchModulo;
  });

  const filteredExercicios = exercicios.filter(e => {
    const matchSearch = e.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.descricao.toLowerCase().includes(searchQuery.toLowerCase());
    const matchNivel = selectedNivel === "todos" || e.nivel === selectedNivel;
    const matchModulo = selectedModulo === "todos" || e.modulo === selectedModulo;
    return matchSearch && matchNivel && matchModulo;
  });

  const assistidosCount = videos.filter(v => v.assistido).length;
  const progressoPct = Math.round((assistidosCount / videos.length) * 100);

  return (
    <>
      {selectedVideo && (
        <VideoPlayerModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      )}

      <div className="space-y-4">
        {/* Folder header */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Cursos
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
          <div className="flex items-center gap-2">
            <span className="text-xl">🇧🇷</span>
            <h3 className="text-gray-900">Português</h3>
          </div>
        </div>

        {/* Progress banner */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-xl p-4 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm text-green-100">Progresso do Curso</p>
              <p className="mt-0.5">
                <span className="text-2xl">{assistidosCount}</span>
                <span className="text-green-200"> / {videos.length} aulas assistidas</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl text-white">{progressoPct}%</p>
              <p className="text-xs text-green-200">concluído</p>
            </div>
          </div>
          <div className="mt-3 h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${progressoPct}%` }}
            />
          </div>
        </div>

        {/* Inner Tabs */}
        <div className="flex border-b border-gray-100">
          <button
            onClick={() => { setInnerTab("videos"); setSearchQuery(""); setSelectedNivel("todos"); setSelectedModulo("todos"); }}
            className={`flex items-center gap-2 px-4 py-2.5 border-b-2 text-sm transition-colors ${
              innerTab === "videos"
                ? "border-green-600 text-green-700"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
          >
            <Video className="w-4 h-4" />
            Vídeos
            <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full text-xs">{videos.length}</span>
          </button>
          <button
            onClick={() => { setInnerTab("exercicios"); setSearchQuery(""); setSelectedNivel("todos"); setSelectedModulo("todos"); }}
            className={`flex items-center gap-2 px-4 py-2.5 border-b-2 text-sm transition-colors ${
              innerTab === "exercicios"
                ? "border-green-600 text-green-700"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
          >
            <FileText className="w-4 h-4" />
            Folhas de Exercício
            <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full text-xs">{exercicios.length}</span>
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
          <div className="relative flex-1 w-full sm:w-auto">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder={innerTab === "videos" ? "Buscar vídeo..." : "Buscar exercício..."}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-sm"
            />
          </div>

          <select
            value={selectedNivel}
            onChange={e => setSelectedNivel(e.target.value)}
            className="h-9 px-3 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="todos">Todos os níveis</option>
            <option value="Iniciante">Iniciante</option>
            <option value="Intermediário">Intermediário</option>
            <option value="Avançado">Avançado</option>
          </select>

          <select
            value={selectedModulo}
            onChange={e => setSelectedModulo(e.target.value)}
            className="h-9 px-3 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-[200px]"
          >
            <option value="todos">Todos os módulos</option>
            {(innerTab === "videos" ? modulos : modulosEx).map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>

          {innerTab === "videos" && (
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 transition-colors ${viewMode === "grid" ? "bg-gray-100" : "hover:bg-gray-50"}`}
              >
                <LayoutGrid className="w-4 h-4 text-gray-600" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 transition-colors ${viewMode === "list" ? "bg-gray-100" : "hover:bg-gray-50"}`}
              >
                <List className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          )}

          <Button size="sm" className="bg-green-600 hover:bg-green-700 gap-1.5 h-9 shrink-0">
            <Upload className="w-3.5 h-3.5" />
            {innerTab === "videos" ? "Adicionar Vídeo" : "Adicionar Exercício"}
          </Button>
        </div>

        {/* ── Videos Tab ─────────────────────────────────────────────── */}
        {innerTab === "videos" && (
          <>
            {filteredVideos.length === 0 ? (
              <div className="text-center py-10 text-gray-400">
                <Film className="w-10 h-10 mx-auto mb-2 opacity-40" />
                <p className="text-sm">Nenhum vídeo encontrado</p>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredVideos.map(video => (
                  <div
                    key={video.id}
                    className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-all group cursor-pointer"
                    onClick={() => setSelectedVideo(video)}
                  >
                    {/* Thumbnail */}
                    <div className="relative aspect-video bg-gray-900 overflow-hidden">
                      <img
                        src={video.thumbnail}
                        alt={video.titulo}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                      />
                      {/* Play overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 bg-black/40 rounded-full flex items-center justify-center group-hover:bg-black/60 transition-colors backdrop-blur-sm">
                          <Play className="w-6 h-6 text-white ml-0.5" />
                        </div>
                      </div>
                      {/* Duration pill */}
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded-md flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {video.duracao}
                      </div>
                      {/* Watched badge */}
                      {video.assistido && (
                        <div className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-md flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" /> Assistido
                        </div>
                      )}
                      {/* Aula number */}
                      <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-md">
                        Aula {video.aula}
                      </div>
                    </div>
                    {/* Info */}
                    <div className="p-3.5">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="text-sm text-gray-800 line-clamp-2 leading-snug">{video.titulo}</p>
                        <span className={`shrink-0 mt-0.5 px-1.5 py-0.5 rounded-full text-xs border ${nivelColor[video.nivel]}`}>
                          {video.nivel}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-2 mt-1">{video.descricao}</p>
                      <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                        <BookOpen className="w-3 h-3" /> {video.modulo}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* List view */
              <div className="space-y-2">
                {filteredVideos.map(video => (
                  <div
                    key={video.id}
                    className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-green-100 hover:bg-green-50/20 transition-colors cursor-pointer group"
                    onClick={() => setSelectedVideo(video)}
                  >
                    {/* Thumbnail small */}
                    <div className="relative w-24 h-14 rounded-lg overflow-hidden bg-gray-200 shrink-0">
                      <img src={video.thumbnail} alt="" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-7 h-7 bg-black/50 rounded-full flex items-center justify-center">
                          <Play className="w-3.5 h-3.5 text-white ml-0.5" />
                        </div>
                      </div>
                      {video.assistido && (
                        <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">Aula {video.aula}</span>
                        <span className={`px-1.5 py-0.5 rounded-full text-xs border ${nivelColor[video.nivel]}`}>{video.nivel}</span>
                      </div>
                      <p className="text-sm text-gray-800 mt-0.5 truncate">{video.titulo}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{video.modulo}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {video.duracao}
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 gap-1 text-green-700 hover:bg-green-100 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={e => { e.stopPropagation(); setSelectedVideo(video); }}
                      >
                        <Play className="w-3.5 h-3.5" /> Assistir
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* ── Exercícios Tab ──────────────────────────────────────────── */}
        {innerTab === "exercicios" && (
          <div className="space-y-3">
            {filteredExercicios.length === 0 ? (
              <div className="text-center py-10 text-gray-400">
                <FileText className="w-10 h-10 mx-auto mb-2 opacity-40" />
                <p className="text-sm">Nenhum exercício encontrado</p>
              </div>
            ) : (
              filteredExercicios.map(ex => (
                <div
                  key={ex.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl border border-gray-100 hover:border-green-100 hover:bg-green-50/20 transition-colors group"
                >
                  {/* File icon */}
                  <div className="w-12 h-14 bg-red-50 border border-red-100 rounded-lg flex flex-col items-center justify-center shrink-0 gap-0.5">
                    <FileText className="w-5 h-5 text-red-500" />
                    <span className="text-xs text-red-400">PDF</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm text-gray-800">{ex.titulo}</p>
                      {ex.baixado && (
                        <span className="flex items-center gap-1 text-xs text-green-600">
                          <CheckCircle className="w-3 h-3" /> Baixado
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{ex.descricao}</p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <span className={`px-1.5 py-0.5 rounded-full text-xs border ${nivelColor[ex.nivel]}`}>
                        {ex.nivel}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${tipoColor[ex.tipo]}`}>
                        {ex.tipo}
                      </span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <FileText className="w-3 h-3" /> {ex.paginas} páginas
                      </span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <BookOpen className="w-3 h-3" /> {ex.modulo}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 gap-1.5 text-xs"
                    >
                      <Eye className="w-3.5 h-3.5" /> Visualizar
                    </Button>
                    <Button
                      size="sm"
                      className={`h-8 gap-1.5 text-xs ${ex.baixado ? "bg-gray-100 text-gray-600 hover:bg-gray-200 border" : "bg-green-600 hover:bg-green-700"}`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      {ex.baixado ? "Baixar novamente" : "Baixar PDF"}
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
}

// ── Main CursosTab ─────────────────────────────────────────────────────────────

export function CursosTab() {
  const [openFolder, setOpenFolder] = useState<string | null>(null);

  if (openFolder === "portugues") {
    return <PortuguesFolder onBack={() => setOpenFolder(null)} />;
  }

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-800">Biblioteca de Cursos</p>
          <p className="text-xs text-gray-500 mt-0.5">Materiais educacionais para os migrantes</p>
        </div>
        <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 gap-1.5 h-9">
          <Plus className="w-3.5 h-3.5" /> Nova Pasta
        </Button>
      </div>

      {/* Stats strip */}
      <div className="flex gap-4 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
        <div className="flex items-center gap-2">
          <Folder className="w-4 h-4 text-indigo-500" />
          <span className="text-sm text-gray-700"><span className="text-indigo-700">{folders.length}</span> pastas</span>
        </div>
        <div className="w-px bg-indigo-200" />
        <div className="flex items-center gap-2">
          <Video className="w-4 h-4 text-indigo-500" />
          <span className="text-sm text-gray-700"><span className="text-indigo-700">23</span> vídeos</span>
        </div>
        <div className="w-px bg-indigo-200" />
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-indigo-500" />
          <span className="text-sm text-gray-700"><span className="text-indigo-700">15</span> exercícios</span>
        </div>
      </div>

      {/* Folders grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {folders.map(folder => (
          <button
            key={folder.id}
            onClick={() => setOpenFolder(folder.id)}
            className={`text-left p-4 rounded-xl border-2 hover:shadow-md transition-all group ${folder.bgCor}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{folder.icone}</span>
                <div>
                  <p className={`text-sm ${folder.cor}`}>{folder.nome}</p>
                  {folder.id !== "portugues" && (
                    <span className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                      <Lock className="w-3 h-3" /> Em breve
                    </span>
                  )}
                </div>
              </div>
              <ChevronRight className={`w-4 h-4 ${folder.cor} opacity-0 group-hover:opacity-100 transition-opacity`} />
            </div>
            <p className="text-xs text-gray-500 mb-3 line-clamp-2">{folder.descricao}</p>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <Film className="w-3 h-3" /> {folder.totalVideos} vídeos
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <FileText className="w-3 h-3" /> {folder.totalExercicios} exercícios
              </span>
            </div>
          </button>
        ))}

        {/* Add new folder placeholder */}
        <button className="text-left p-4 rounded-xl border-2 border-dashed border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/50 transition-all group flex flex-col items-center justify-center gap-2 min-h-[140px]">
          <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
            <Plus className="w-5 h-5 text-gray-400 group-hover:text-indigo-600" />
          </div>
          <p className="text-sm text-gray-400 group-hover:text-indigo-600 transition-colors">Nova Pasta</p>
        </button>
      </div>
    </div>
  );
}
