import { Filter, Calendar, Users, RefreshCw } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

interface Specialist {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  isActive: boolean;
}

interface FilterControlsProps {
  selectedSpecialist: string;
  setSelectedSpecialist: (value: string) => void;
  selectedMonths: number[];
  setSelectedMonths: (value: number[]) => void;
}

const MONTHS = [
  { value: 1, label: "Enero" },
  { value: 2, label: "Febrero" },
  { value: 3, label: "Marzo" },
  { value: 4, label: "Abril" },
  { value: 5, label: "Mayo" },
  { value: 6, label: "Junio" },
  { value: 7, label: "Julio" },
  { value: 8, label: "Agosto" }
];

export function FilterControls({
  selectedSpecialist,
  setSelectedSpecialist,
  selectedMonths,
  setSelectedMonths
}: FilterControlsProps) {
  const queryClient = useQueryClient();
  
  const { data: specialists = [] } = useQuery<Specialist[]>({
    queryKey: ['/api/specialists'],
    refetchInterval: 30000,
  });

  const clearFilters = () => {
    setSelectedSpecialist("todos");
    setSelectedMonths([]);
  };

  const refreshData = async () => {
    // Invalidar y refrescar todas las consultas del dashboard
    await queryClient.invalidateQueries({ queryKey: ['/api/dashboard/summary'] });
    await queryClient.invalidateQueries({ queryKey: ['/api/dashboard/specialist-comparison'] });
    await queryClient.invalidateQueries({ queryKey: ['/api/specialists'] });
    
    // Forzar refetch inmediato
    await queryClient.refetchQueries({ queryKey: ['/api/dashboard/summary'] });
    await queryClient.refetchQueries({ queryKey: ['/api/dashboard/specialist-comparison'] });
    await queryClient.refetchQueries({ queryKey: ['/api/specialists'] });
  };

  const handleMonthChange = (monthValue: number, checked: boolean) => {
    if (checked) {
      setSelectedMonths([...selectedMonths, monthValue]);
    } else {
      setSelectedMonths(selectedMonths.filter(m => m !== monthValue));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Filter className="h-5 w-5 text-[var(--sidebar-primary)]" />
        <h3 className="text-lg font-semibold text-gray-900">Filtros de Análisis</h3>
        <div className="ml-auto text-sm text-gray-500">Enero - Agosto 2025</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Specialist Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Filtrar por Especialista
          </label>
          <select 
            value={selectedSpecialist}
            onChange={(e) => setSelectedSpecialist(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--sidebar-primary)] focus:border-transparent"
          >
            <option value="todos">Todos los Especialistas</option>
            {specialists.map((specialist) => (
              <option key={specialist.id} value={specialist.id}>
                {specialist.name}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            Analizar datos de un especialista específico
          </p>
        </div>

        {/* Month Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Filtrar por Meses
          </label>
          <div className="grid grid-cols-4 gap-2">
            {MONTHS.map((month) => (
              <div key={month.value} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id={`month-${month.value}`}
                  checked={selectedMonths.includes(month.value)}
                  onChange={(e) => handleMonthChange(month.value, e.target.checked)}
                  className="rounded border-gray-300 text-[var(--sidebar-primary)] focus:ring-[var(--sidebar-primary)]"
                />
                <label 
                  htmlFor={`month-${month.value}`}
                  className="text-sm text-gray-700 cursor-pointer"
                >
                  {month.label}
                </label>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500">
            Selecciona meses específicos para análisis detallado
          </p>
        </div>
      </div>

      {/* Visual Filter Summary Cards */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
            <div className="text-lg font-semibold text-blue-700">{specialists?.length || 0}</div>
            <div className="text-xs text-blue-600">Especialistas Activos</div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
            <div className="text-lg font-semibold text-green-700">
              {selectedMonths.length === 0 ? "8" : selectedMonths.length}
            </div>
            <div className="text-xs text-green-600">Meses Analizados</div>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 text-center">
            <div className="text-lg font-semibold text-orange-700">
              {selectedSpecialist === "todos" ? "Todos" : "1"}
            </div>
            <div className="text-xs text-orange-600">Especialista(s)</div>
          </div>
        </div>
      </div>

      {/* Apply Filters Section */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-3">
            <button 
              onClick={refreshData}
              className="bg-[var(--sidebar-primary)] text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Refrescar Datos
            </button>
            <button 
              onClick={clearFilters}
              className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Limpiar Todo
            </button>
          </div>
          <div className="text-sm text-gray-600">
            {selectedSpecialist !== "todos" ? "Filtrado por especialista" : ""}
            {selectedMonths.length > 0 ? ` • ${selectedMonths.length} meses` : ""}
          </div>
        </div>
      </div>
    </div>
  );
}