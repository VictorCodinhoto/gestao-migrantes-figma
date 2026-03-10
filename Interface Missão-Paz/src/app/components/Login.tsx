import { useState } from "react";
import { useNavigate } from "react-router";
import { Globe, Lock, Mail, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulação de autenticação
    setTimeout(() => {
      if (email && password) {
        // Login bem-sucedido - redireciona para dashboard
        navigate("/");
      } else {
        setError("Por favor, preencha todos os campos");
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      
      <div className="w-full max-w-md relative z-10">
        {/* Logo e Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl shadow-xl mb-4">
            <Globe className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-gray-900 mb-2">Sistema de Gestão</h1>
          <p className="text-gray-600">Atendimento ao Migrante</p>
          <Badge className="mt-3 bg-blue-50 text-blue-700 border-blue-200">
            <ShieldCheck className="w-3 h-3 mr-1" />
            Ambiente Seguro
          </Badge>
        </div>

        {/* Card de Login */}
        <Card className="shadow-2xl border-gray-200">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-center text-gray-900">Acesse sua conta</CardTitle>
            <p className="text-sm text-gray-500 text-center">
              Entre com suas credenciais para continuar
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Campo Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm text-gray-700 block">
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Campo Senha */}
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm text-gray-700 block">
                  Senha
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Opções adicionais */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  Lembrar-me
                </label>
                <button
                  type="button"
                  className="text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Esqueceu a senha?
                </button>
              </div>

              {/* Mensagem de erro */}
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              {/* Botão de Login */}
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/30"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Entrando...
                  </div>
                ) : (
                  "Entrar"
                )}
              </Button>
            </form>

            {/* Divisor */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-white text-gray-500">Acesso rápido para teste</span>
              </div>
            </div>

            {/* Credenciais de demonstração */}
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-800 mb-2">Credenciais de demonstração:</p>
              <div className="space-y-1">
                <p className="text-xs text-blue-700">
                  <strong>E-mail:</strong> admin@sistema.org
                </p>
                <p className="text-xs text-blue-700">
                  <strong>Senha:</strong> admin123
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="w-full mt-3 border-blue-300 text-blue-700 hover:bg-blue-100"
                onClick={() => {
                  setEmail("admin@sistema.org");
                  setPassword("admin123");
                }}
              >
                Preencher automaticamente
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Sistema de Gestão de Migrantes © 2026
          </p>
          <p className="text-xs text-gray-400 mt-1">
            v2.0.0 • Todos os direitos reservados
          </p>
        </div>
      </div>
    </div>
  );
}
