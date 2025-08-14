import { LucideIcon } from "lucide-react";

interface ChartPlaceholderProps {
  title: string;
  type: "line" | "bar" | "pie";
  icon: LucideIcon;
  legend: string;
  fullWidth?: boolean;
}

const chartIcons = {
  line: "fas fa-chart-line",
  bar: "fas fa-chart-bar", 
  pie: "fas fa-chart-pie"
};

export function ChartPlaceholder({ title, type, icon: Icon, legend, fullWidth = false }: ChartPlaceholderProps) {
  const legendColors = {
    line: "bg-[var(--sidebar-primary)]",
    bar: "bg-blue-500",
    pie: "space-x-4"
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 ${fullWidth ? 'xl:col-span-2' : ''}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {type === "pie" ? (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#9BBB59' }}></div>
              <span className="text-sm text-gray-600">Excelente</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#4F81BD' }}></div>
              <span className="text-sm text-gray-600">Bueno</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#C0504D' }}></div>
              <span className="text-sm text-gray-600">Regular</span>
            </div>
          </div>
        ) : (
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: type === 'line' ? '#4F81BD' : '#9BBB59' }}></div>
            <span className="text-sm text-gray-600">{legend}</span>
          </div>
        )}
      </div>
      
      {/* Chart Placeholder */}
      <div className="h-64 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
        <div className="text-center">
          <Icon size={48} className="text-gray-400 mb-2 mx-auto" />
          <p className="text-gray-500 font-medium">
            Gráfico de {type === 'line' ? 'Líneas' : type === 'bar' ? 'Barras' : 'Pastel'}
          </p>
          <p className="text-sm text-gray-400">Integración con Power BI</p>
        </div>
      </div>
    </div>
  );
}
