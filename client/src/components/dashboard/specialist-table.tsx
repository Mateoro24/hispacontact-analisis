
import { 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Loader2,
  Trophy,
  Briefcase,
  BarChart3,
  Calendar,
  Users,
  DollarSign,
  Target,
  CheckCircle,
  UserCheck
} from "lucide-react";

interface Specialist {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  isActive: boolean;
}

interface SpecialistMetrics {
  totalRevenue: number;
  totalCases: number;
  avgAttendance: number;
  avgProspectQuality: number;
  totalScheduledConsultations: number;
  totalCompletedConsultations: number;
  totalProspects: number;
  totalInitialPayments: number;
  monthlyData: Array<{
    month: number;
    revenue: number;
    cases: number;
    attendance: number;
    scheduledConsultations: number;
    completedConsultations: number;
    prospects: number;
    initialPayment: number;
  }>;
}

interface SpecialistComparison {
  specialist: Specialist;
  metrics: SpecialistMetrics;
}

interface SpecialistTableProps {
  specialists?: SpecialistComparison[];
  isLoading?: boolean;
}

const MONTH_NAMES = [
  'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago'
];

export function SpecialistTable({ specialists = [], isLoading = false }: SpecialistTableProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-[var(--sidebar-primary)]" />
          <p className="text-gray-600">Cargando datos de especialistas...</p>
        </div>
      </div>
    );
  }

  if (!specialists.length) {
    return (
      <div className="text-center py-12">
        <Briefcase className="h-12 w-12 mx-auto mb-4 text-gray-400" />
        <p className="text-gray-600">No hay datos de especialistas disponibles</p>
      </div>
    );
  }

  const getTrendIcon = (current: number, previous: number) => {
    if (current > previous) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (current < previous) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Minus className="h-4 w-4 text-gray-500" />;
  };

  const getPerformanceColor = (value: number, type: 'revenue' | 'attendance' | 'prospect' | 'conversion') => {
    switch (type) {
      case 'revenue':
        if (value > 200000) return 'text-green-600 bg-green-50';
        if (value > 150000) return 'text-yellow-600 bg-yellow-50';
        return 'text-red-600 bg-red-50';
      case 'attendance':
        if (value > 90) return 'text-green-600 bg-green-50';
        if (value > 80) return 'text-yellow-600 bg-yellow-50';
        return 'text-red-600 bg-red-50';
      case 'prospect':
        if (value > 80) return 'text-green-600 bg-green-50';
        if (value > 70) return 'text-yellow-600 bg-yellow-50';
        return 'text-red-600 bg-red-50';
      case 'conversion':
        if (value > 30) return 'text-green-600 bg-green-50';
        if (value > 20) return 'text-yellow-600 bg-yellow-50';
        return 'text-red-600 bg-red-50';
      default:
        return '';
    }
  };

  // Calculate summary metrics
  const totalScheduledConsultations = specialists.reduce((sum, s) => sum + (s.metrics.totalScheduledConsultations || 0), 0);
  const totalCompletedConsultations = specialists.reduce((sum, s) => sum + (s.metrics.totalCompletedConsultations || 0), 0);
  const totalProspects = specialists.reduce((sum, s) => sum + (s.metrics.totalProspects || 0), 0);
  const totalInitialPayments = specialists.reduce((sum, s) => sum + (s.metrics.totalInitialPayments || 0), 0);
  const avgAttendanceRate = specialists.reduce((sum, s) => sum + s.metrics.avgAttendance, 0) / specialists.length;
  const avgProspectRate = specialists.reduce((sum, s) => sum + s.metrics.avgProspectQuality, 0) / specialists.length;

  return (
    <div className="space-y-6">
      {/* Summary Cards - Métricas del Archivo CSV */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-medium">Consultas Programadas</p>
              <p className="text-2xl font-bold text-blue-900">{totalScheduledConsultations}</p>
              <p className="text-xs text-blue-700">Total enero-agosto</p>
            </div>
            <Calendar className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-medium">Asistencias</p>
              <p className="text-2xl font-bold text-green-900">{totalCompletedConsultations}</p>
              <p className="text-xs text-green-700">{avgAttendanceRate.toFixed(1)}% promedio</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-sm font-medium">Buenos Prospectos</p>
              <p className="text-2xl font-bold text-purple-900">{totalProspects}</p>
              <p className="text-xs text-purple-700">{avgProspectRate.toFixed(1)}% promedio</p>
            </div>
            <Target className="h-8 w-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-600 text-sm font-medium">Pagos Iniciales</p>
              <p className="text-2xl font-bold text-orange-900">${specialists.reduce((sum, s) => sum + s.metrics.totalRevenue, 0).toLocaleString('en-US')}</p>
              <p className="text-xs text-orange-700">Total recaudado</p>
            </div>
            <DollarSign className="h-8 w-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Specialists Table - Datos del CSV */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Especialista
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Consultas Prog.
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Asistencias
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  % Asistencia
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Buenos Prosp.
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  % Prospecto
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nuevos Casos
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pago Inicial
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ingresos Totales
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tendencia
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {specialists.map((item, index) => {
                const { specialist, metrics } = item;
                const isTopPerformer = index === 0;
                const recentMonths = metrics.monthlyData.slice(-2);
                const trend = recentMonths.length === 2 
                  ? getTrendIcon(recentMonths[1].revenue, recentMonths[0].revenue) 
                  : <Minus className="h-4 w-4 text-gray-400" />;

                const conversionRate = metrics.totalScheduledConsultations > 0 
                  ? (metrics.totalCases / metrics.totalScheduledConsultations * 100)
                  : 0;

                return (
                  <tr key={specialist.id} className={isTopPerformer ? 'bg-purple-25' : 'hover:bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ${
                          isTopPerformer ? 'bg-purple-100' : 'bg-gray-100'
                        }`}>
                          {isTopPerformer && <Trophy className="h-5 w-5 text-purple-600" />}
                          {!isTopPerformer && (
                            <span className="text-sm font-medium text-gray-600">
                              {specialist.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          )}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 flex items-center gap-2">
                            {specialist.name}
                            {isTopPerformer && <Trophy className="h-4 w-4 text-purple-500" />}
                          </div>
                          <div className="text-xs text-gray-500">{specialist.position}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                      {metrics.totalScheduledConsultations || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                      {metrics.totalCompletedConsultations || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        getPerformanceColor(metrics.avgAttendance, 'attendance')
                      }`}>
                        {metrics.avgAttendance.toFixed(1)}%
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                      {metrics.totalProspects || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        getPerformanceColor(metrics.avgProspectQuality, 'prospect')
                      }`}>
                        {metrics.avgProspectQuality.toFixed(1)}%
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        getPerformanceColor(conversionRate, 'conversion')
                      }`}>
                        {metrics.totalCases}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                      ${(metrics.totalInitialPayments || 0).toLocaleString('en-US')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        getPerformanceColor(metrics.totalRevenue, 'revenue')
                      }`}>
                        ${metrics.totalRevenue.toLocaleString('en-US')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      {trend}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Monthly Performance Chart - Evolución según CSV */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Evolución Mensual - Métricas Clave del CSV</h3>
        
        {/* Legend */}
        <div className="flex justify-center mb-4 space-x-6 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-sm bg-blue-500"></div>
            <span className="text-gray-600">Ingresos</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-sm bg-green-500"></div>
            <span className="text-gray-600">Asistencias</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-sm bg-purple-500"></div>
            <span className="text-gray-600">Buenos Prospectos</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-sm bg-orange-500"></div>
            <span className="text-gray-600">Nuevos Casos</span>
          </div>
        </div>

        <div className="grid grid-cols-8 gap-4">
          {MONTH_NAMES.map((month, monthIndex) => (
            <div key={month} className="text-center">
              <div className="text-xs font-medium text-gray-500 mb-2">{month}</div>
              <div className="space-y-1">
                {specialists.slice(0, 3).map((item, specIndex) => {
                  const monthData = item.metrics.monthlyData[monthIndex];
                  const revenue = monthData ? monthData.revenue : 0;
                  const maxRevenue = 80000; // Scale for visual representation
                  const height = Math.max(4, (revenue / maxRevenue) * 40);
                  
                  return (
                    <div
                      key={item.specialist.id}
                      className={`w-full rounded-sm`}
                      style={{ 
                        height: `${height}px`,
                        backgroundColor: specIndex === 0 ? '#4F81BD' : 
                                       specIndex === 1 ? '#9BBB59' : '#C0504D'
                      }}
                      title={`${item.specialist.name}: $${revenue.toLocaleString('en-US')}`}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center mt-4 space-x-4 text-xs">
          {specialists.slice(0, 3).map((item, index) => (
            <div key={item.specialist.id} className="flex items-center space-x-1">
              <div 
                className="w-3 h-3 rounded-sm"
                style={{ 
                  backgroundColor: index === 0 ? '#4F81BD' : 
                                   index === 1 ? '#9BBB59' : '#C0504D'
                }}
              />
              <span className="text-gray-600">{item.specialist.name.split(' ')[0]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CSV Data Summary */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumen de Datos del Archivo CSV</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="bg-white rounded-lg p-3">
            <div className="text-gray-600">Eficiencia de Asistencia</div>
            <div className="text-lg font-bold text-blue-600">
              {((totalCompletedConsultations / totalScheduledConsultations) * 100).toFixed(1)}%
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="text-gray-600">Tasa de Prospectos</div>
            <div className="text-lg font-bold text-purple-600">
              {((totalProspects / totalCompletedConsultations) * 100).toFixed(1)}%
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="text-gray-600">Tasa de Conversión</div>
            <div className="text-lg font-bold text-green-600">
              {((specialists.reduce((sum, s) => sum + s.metrics.totalCases, 0) / totalCompletedConsultations) * 100).toFixed(1)}%
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="text-gray-600">Ingreso por Consulta</div>
            <div className="text-lg font-bold text-orange-600">
              ${(specialists.reduce((sum, s) => sum + s.metrics.totalRevenue, 0) / totalCompletedConsultations).toLocaleString('en-US', {maximumFractionDigits: 0})}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
