import { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  Plus,
  Menu,
  X,
  ChevronRight,
  Bell,
  Settings,
  LogOut,
  Ticket,
  Package,
  FileText,
  Globe,
} from "lucide-react";
import { Button } from "./ui/button";

const navItems = [
  {
    label: "Central do Admin",
    href: "/",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: "Migrantes",
    href: "/migrants",
    icon: Users,
    children: [
      { label: "Lista de Migrantes", href: "/migrants" },
      { label: "Novo Cadastro", href: "/migrants/new" },
    ],
  },
  {
    label: "Currículos",
    href: "/#curriculos",
    icon: FileText,
  },
  {
    label: "Alimentos",
    href: "/#alimentos",
    icon: Package,
  },
  {
    label: "Chamados",
    href: "/#chamados",
    icon: Ticket,
  },
  {
    label: "Relatórios",
    href: "/reports",
    icon: BarChart3,
  },
];

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [migrantsExpanded, setMigrantsExpanded] = useState(false);

  const isActive = (href: string, exact = false) => {
    if (exact) return location.pathname === href;
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href.split("#")[0]);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-100">
        <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow">
          <Globe className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-sm text-gray-900">Sistema de Gestão</p>
          <p className="text-xs text-gray-400">Atendimento ao Migrante</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          if (item.children) {
            const active = isActive(item.href);
            return (
              <div key={item.href}>
                <button
                  onClick={() => setMigrantsExpanded((v) => !v)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  <item.icon className={`w-4 h-4 ${active ? "text-blue-600" : ""}`} />
                  <span className="flex-1 text-left">{item.label}</span>
                  <ChevronRight
                    className={`w-3.5 h-3.5 transition-transform ${migrantsExpanded ? "rotate-90" : ""}`}
                  />
                </button>
                {migrantsExpanded && (
                  <div className="ml-7 mt-0.5 space-y-0.5 border-l border-gray-100 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        to={child.href}
                        onClick={() => setSidebarOpen(false)}
                        className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                          location.pathname === child.href
                            ? "bg-blue-50 text-blue-700"
                            : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          const active = isActive(item.href, item.exact);
          return (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                active
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <item.icon className={`w-4 h-4 ${active ? "text-blue-600" : ""}`} />
              <span>{item.label}</span>
              {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600" />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="px-3 pb-4 space-y-0.5 border-t border-gray-100 pt-3">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors">
          <Settings className="w-4 h-4" />
          Configurações
        </button>
        <button
          onClick={() => navigate("/login")}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sair
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex flex-col w-60 bg-white border-r border-gray-100 fixed inset-y-0 left-0 z-30 shadow-sm">
        <SidebarContent />
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-100 shadow-xl transform transition-transform duration-300 lg:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={() => setSidebarOpen(false)}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
        <SidebarContent />
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col lg:ml-60">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-100 sticky top-0 z-20 shadow-sm">
          <div className="flex items-center justify-between px-4 sm:px-6 h-14">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                <Menu className="w-5 h-5 text-gray-600" />
              </button>
              {/* Breadcrumb */}
              <nav className="hidden sm:flex items-center gap-1.5 text-sm text-gray-500">
                <Link to="/" className="hover:text-blue-600 transition-colors">Início</Link>
                {location.pathname !== "/" && (
                  <>
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span className="text-gray-800 capitalize">
                      {location.pathname.split("/").filter(Boolean)[0]?.replace(/-/g, " ") || ""}
                    </span>
                  </>
                )}
              </nav>
            </div>

            <div className="flex items-center gap-2">
              <button className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </button>

              <Link to="/migrants/new">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 gap-1.5 hidden sm:flex">
                  <Plus className="w-3.5 h-3.5" />
                  Novo Migrante
                </Button>
              </Link>

              <div className="flex items-center gap-2 pl-2 border-l border-gray-100">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">AD</span>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm text-gray-800 leading-none">Administrador</p>
                  <p className="text-xs text-gray-400 mt-0.5">admin@sistema.org</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 sm:px-6 py-6">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="px-6 py-3 border-t border-gray-100 bg-white">
          <p className="text-xs text-gray-400 text-center">
            Sistema de Gestão de Migrantes © 2026 — v2.0.0
          </p>
        </footer>
      </div>
    </div>
  );
}