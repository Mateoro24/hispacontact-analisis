import { ChevronRight, Home, BarChart3, Users, Target, FileSpreadsheet } from "lucide-react";

interface BreadcrumbNavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const SECTIONS = {
  "resumen": { 
    label: "Resumen Ejecutivo", 
    icon: Home,
    description: "Vista general y KPIs principales"
  },
  "ingresos": { 
    label: "Análisis de Ingresos", 
    icon: BarChart3,
    description: "Ingresos por especialista y tendencias"
  },
  "especialistas": { 
    label: "Comparación de Especialistas", 
    icon: Users,
    description: "Rendimiento individual y rankings"
  },
  "source-leads": { 
    label: "Fuentes de Leads", 
    icon: Target,
    description: "Análisis ROI y conversión por fuente"
  },
  "datos-excel": { 
    label: "Datos Detallados", 
    icon: FileSpreadsheet,
    description: "Vista completa de datos por mes"
  }
};

export function BreadcrumbNavigation({ activeSection, onSectionChange }: BreadcrumbNavigationProps) {
  const currentSection = SECTIONS[activeSection as keyof typeof SECTIONS];
  
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Current Section Display */}
        <div className="flex items-center space-x-2">
          {currentSection && (
            <>
              <currentSection.icon className="h-5 w-5 text-purple-600" />
              <h1 className="text-lg font-semibold text-gray-900">{currentSection.label}</h1>
            </>
          )}
        </div>
        
        {/* Section Description */}
        <div className="text-sm text-gray-500">
          {currentSection?.description}
        </div>
      </div>
    </div>
  );
}