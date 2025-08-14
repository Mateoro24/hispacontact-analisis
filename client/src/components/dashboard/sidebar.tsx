import { cn } from "@/lib/utils";
import { X, BarChart3, Users, Briefcase, TrendingUp, User, FileSpreadsheet, Target, Calculator, UserPlus, Brain, Zap, Award, Database } from "lucide-react";

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const navigationItems = [
  {
    id: "resumen",
    label: "Resumen",
    icon: BarChart3
  },
  {
    id: "especialistas",
    label: "Especialistas",
    icon: Users
  },
  {
    id: "comparacion",
    label: "Comparación",
    icon: UserPlus
  },
  {
    id: "casos",
    label: "Casos",
    icon: Briefcase
  },
  {
    id: "tendencias",
    label: "Tendencias",
    icon: TrendingUp
  },
  {
    id: "predictivo",
    label: "Análisis Predictivo",
    icon: Calculator
  },
  {
    id: "source-leads",
    label: "Source Leads",
    icon: Target
  },
  {
    id: "intakes",
    label: "Intakes",
    icon: FileSpreadsheet
  },
  {
    id: "performance",
    label: "Performance IA",
    icon: Brain
  },
  {
    id: "leads",
    label: "Optimizador Leads",
    icon: Zap
  },
  {
    id: "propuesta",
    label: "Propuesta Estratégica",
    icon: Award
  },
  {
    id: "crm-sync",
    label: "Sincronización CRM",
    icon: Database
  }
];

export function Sidebar({ activeSection, setActiveSection, isOpen, setIsOpen }: SidebarProps) {
  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  return (
    <aside 
      className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-[var(--sidebar)] text-[var(--sidebar-foreground)] transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex items-center justify-between h-16 px-6 border-b border-[var(--sidebar-border)]">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <button 
          onClick={() => setIsOpen(false)}
          className="lg:hidden text-gray-400 hover:text-white"
        >
          <X size={20} />
        </button>
      </div>
      
      {/* Navigation Menu */}
      <nav className="mt-8">
        <ul className="space-y-2 px-4">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    "w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 text-left",
                    isActive 
                      ? "bg-[var(--sidebar-accent)] border-l-3 border-[var(--sidebar-primary)]" 
                      : "hover:bg-[var(--sidebar-accent)]"
                  )}
                >
                  <Icon 
                    size={20} 
                    className={cn(
                      "mr-3",
                      isActive ? "text-[var(--sidebar-primary)]" : "text-gray-400"
                    )} 
                  />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {/* User Profile Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[var(--sidebar-border)]">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-[var(--sidebar-primary)] rounded-full flex items-center justify-center">
            <User size={20} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-medium">Admin Usuario</p>
            <p className="text-xs text-gray-400">Administrador</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
