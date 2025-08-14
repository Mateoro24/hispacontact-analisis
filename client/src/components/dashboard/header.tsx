import { Menu, ChevronDown, User, Building2, Clock, Activity, Search } from "lucide-react";
import { NotificationCenter } from "./notification-center";

interface HeaderProps {
  onMenuClick: () => void;
  summary?: any;
  specialists?: any[];
}

export function Header({ onMenuClick, summary, specialists }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={onMenuClick}
              className="lg:hidden text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[var(--sidebar-primary)] to-purple-600 rounded-lg flex items-center justify-center">
                <Building2 size={20} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard de Consultoría</h1>
                <p className="text-sm text-gray-600 mt-1">Análisis de ingresos y desempeño por especialista</p>
              </div>
            </div>
          </div>
          
          {/* Enhanced Header Controls */}
          <div className="flex items-center space-x-4">
            {/* Simplified Status */}
            <div className="hidden md:flex items-center space-x-3 px-3 py-2 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-green-700">Activo</span>
              </div>
              <span className="text-xs text-green-600">
                {summary ? `$${summary.totalRevenue.toLocaleString()}` : "Cargando..."}
              </span>
            </div>
            
            {/* Notification Center */}
            <NotificationCenter summary={summary} specialists={specialists || []} />
            
            {/* Enhanced User Profile */}
            <div className="relative group">
              <button className="flex items-center space-x-3 bg-gradient-to-r from-purple-50 to-blue-50 hover:from-purple-100 hover:to-blue-100 px-4 py-2 rounded-lg transition-all duration-200 border border-purple-200">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-sm">
                  <User size={16} className="text-white" />
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-sm font-medium text-gray-900">Director Ejecutivo</div>
                  <div className="text-xs text-purple-600">Consultoría Estratégica</div>
                </div>
                <ChevronDown size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
              </button>
              
              {/* User Dropdown (Hidden but structured) */}
              <div className="absolute right-0 top-12 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="p-3 border-b border-gray-100">
                  <div className="text-sm font-medium text-gray-900">Director Ejecutivo</div>
                  <div className="text-xs text-gray-500">admin@consultoria.com</div>
                </div>
                <div className="p-1">
                  <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">Mi Perfil</button>
                  <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">Configuración</button>
                  <button className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded">Cerrar Sesión</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Sub-header with breadcrumb */}
      <div className="px-6 py-2 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-gray-600">
            <Building2 size={14} />
            <span>Consultoría Estratégica</span>
            <span>•</span>
            <span>Dashboard Principal</span>
            <span>•</span>
            <span className="text-[var(--sidebar-primary)] font-medium">Enero - Agosto 2025</span>
          </div>
          <div className="text-gray-500">
            Comparativa de {new Date().getFullYear()} • {new Date().toLocaleDateString('es-ES', { month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>
    </header>
  );
}
