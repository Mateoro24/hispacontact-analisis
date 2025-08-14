import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { FilterControls } from "@/components/dashboard/filter-controls";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ChartPlaceholder } from "@/components/dashboard/chart-placeholder";
import { SpecialistTable } from "@/components/dashboard/specialist-table";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { CasesChart } from "@/components/dashboard/cases-chart";
import { AttendanceProspectsChart } from "@/components/dashboard/attendance-prospects-chart";
import { TrendAnalysisChart } from "@/components/dashboard/trend-analysis-chart";
import { NewCasesChart } from "@/components/dashboard/new-cases-chart";
import { ConversionFunnelChart } from "@/components/dashboard/conversion-funnel-chart";
import { EfficiencyMetricsChart } from "@/components/dashboard/efficiency-metrics-chart";
import { ExcelDataView } from "@/components/dashboard/excel-data-view";
import { SourceLeadsView } from "@/components/dashboard/source-leads-view";
import { ExecutiveSummary } from "@/components/dashboard/executive-summary";
import { EnhancedMetricCard } from "@/components/dashboard/enhanced-metric-card";
import { BreadcrumbNavigation } from "@/components/dashboard/breadcrumb-navigation";
import { PerformanceIndicators } from "@/components/dashboard/performance-indicators";
import SpecialistComparisonTool from "@/components/dashboard/specialist-comparison-tool";
import { PredictiveAnalysis } from "@/components/dashboard/predictive-analysis";
import { PerformanceAnalysisReal } from "@/components/dashboard/performance-analysis-real";
import { LeadConversionOptimizerFinal } from "@/components/dashboard/lead-conversion-optimizer-final";
import { StrategicProposalFinal } from "@/components/dashboard/strategic-proposal-final";
import { RealTimeSyncPanel } from "@/components/dashboard/real-time-sync-panel";
import { 
  DollarSign, 
  Crown, 
  BarChart3, 
  Percent, 
  PlusCircle, 
  CalendarCheck,
  TrendingUp,
  BarChart,
  PieChart,
  Loader2,
  Target,
  Users,
  Calendar,
  Filter
} from "lucide-react";

interface DashboardSummary {
  totalRevenue: number;
  avgRevenue: number;
  topSpecialist: {
    name: string;
    revenue: number;
  };
  avgAttendanceRate: number;
  totalNewCases: number;
  totalConsultations: number;
  specialistCount: number;
  monthlyData: {
    revenues: number[];
    cases: number[];
    attendanceRates: number[];
  };
}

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
  avgSatisfaction: number;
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

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("resumen");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Filter state - simplified to direct application
  const [selectedSpecialist, setSelectedSpecialist] = useState("todos");
  const [selectedMonths, setSelectedMonths] = useState<number[]>([]);

  // Fetch dashboard summary data
  const { data: summary, isLoading: summaryLoading } = useQuery<DashboardSummary>({
    queryKey: ['/api/dashboard/summary'],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // Fetch specialist comparison data
  const { data: specialists, isLoading: specialistsLoading } = useQuery<SpecialistComparison[]>({
    queryKey: ['/api/dashboard/specialist-comparison'],
    refetchInterval: 30000,
  });

  // Fetch simple specialist list for filters
  const { data: specialistsList, isLoading: specialistsListLoading } = useQuery<Specialist[]>({
    queryKey: ['/api/specialists'],
    refetchInterval: 30000,
  });

  // Filter specialists based on selected filters
  const getFilteredSpecialists = () => {
    if (!specialists) return [];

    return specialists.filter(item => {
      // Filter by specialist
      if (selectedSpecialist !== "todos" && item.specialist.id !== selectedSpecialist) {
        return false;
      }

      return true;
    });
  };

  const filteredSpecialists = getFilteredSpecialists();

  // Calculate filtered metrics
  const getFilteredMetrics = () => {
    if (!filteredSpecialists.length) {
      return {
        totalRevenue: 0,
        avgRevenue: 0,
        topSpecialist: { name: "N/A", revenue: 0 },
        avgAttendanceRate: 0,
        totalNewCases: 0,
        totalConsultations: 0
      };
    }

    const totalRevenue = filteredSpecialists.reduce((sum, s) => sum + s.metrics.totalRevenue, 0);
    const avgRevenue = totalRevenue / filteredSpecialists.length;
    const avgAttendanceRate = filteredSpecialists.reduce((sum, s) => sum + s.metrics.avgAttendance, 0) / filteredSpecialists.length;
    const totalNewCases = filteredSpecialists.reduce((sum, s) => sum + s.metrics.totalCases, 0);

    // Find top specialist from filtered data
    const topSpecialist = filteredSpecialists.reduce((top, current) => 
      current.metrics.totalRevenue > top.metrics.totalRevenue ? current : top
    );

    return {
      totalRevenue,
      avgRevenue,
      topSpecialist: {
        name: topSpecialist.specialist.name,
        revenue: topSpecialist.metrics.totalRevenue
      },
      avgAttendanceRate: Math.round(avgAttendanceRate * 10) / 10,
      totalNewCases,
      totalConsultations: totalNewCases * 2 // Estimación basada en casos
    };
  };

  const filteredMetrics = getFilteredMetrics();

  // Calculate metrics based on month filtering for current data
  const getFilteredMetricsByMonth = () => {
    if (!filteredSpecialists.length) return filteredMetrics;

    // If no months selected, return full metrics
    if (!selectedMonths.length) return filteredMetrics;

    // Filter by months - calculate revenue and cases for selected months only
    let monthlyRevenue = 0;
    let monthlyCases = 0;
    let monthlyAttendance = 0;

    filteredSpecialists.forEach(specialist => {
      selectedMonths.forEach(month => {
        const monthData = specialist.metrics.monthlyData.find(data => data.month === month);
        if (monthData) {
          monthlyRevenue += monthData.revenue;
          monthlyCases += monthData.cases;
          monthlyAttendance += monthData.attendance;
        }
      });
    });

    const avgRevenue = filteredSpecialists.length > 0 ? monthlyRevenue / filteredSpecialists.length : 0;
    const avgAttendance = filteredSpecialists.length > 0 ? monthlyAttendance / (filteredSpecialists.length * selectedMonths.length) : 0;

    // Find top specialist based on monthly data
    let topSpecialistData = { name: "N/A", revenue: 0 };
    let maxMonthlyRevenue = 0;

    filteredSpecialists.forEach(specialist => {
      let specialistMonthlyRevenue = 0;
      selectedMonths.forEach(month => {
        const monthData = specialist.metrics.monthlyData.find(data => data.month === month);
        if (monthData) {
          specialistMonthlyRevenue += monthData.revenue;
        }
      });

      if (specialistMonthlyRevenue > maxMonthlyRevenue) {
        maxMonthlyRevenue = specialistMonthlyRevenue;
        topSpecialistData = {
          name: specialist.specialist.name,
          revenue: specialistMonthlyRevenue
        };
      }
    });

    return {
      totalRevenue: monthlyRevenue,
      avgRevenue,
      topSpecialist: topSpecialistData,
      avgAttendanceRate: Math.round(avgAttendance * 10) / 10,
      totalNewCases: monthlyCases,
      totalConsultations: monthlyCases * 2
    };
  };

  const displayMetrics = getFilteredMetricsByMonth();

  // Dynamic metric cards based on filtered data
  const metricCards = [
    {
      title: "Total de Ingresos",
      value: `$${displayMetrics.totalRevenue.toLocaleString('en-US')}`,
      icon: DollarSign,
      change: "+12.5%",
      changeType: "positive" as const,
      colorClass: "bg-green-100 text-green-600",
      changeClass: "bg-green-100 text-green-800"
    },
    {
      title: "Top Especialista",
      value: displayMetrics.topSpecialist.name,
      subtitle: `$${displayMetrics.topSpecialist.revenue.toLocaleString('en-US')}`,
      icon: Crown,
      colorClass: "bg-purple-100 text-purple-600"
    },
    {
      title: "Ingreso Promedio",
      value: `$${Math.round(displayMetrics.avgRevenue).toLocaleString('en-US')}`,
      icon: BarChart3,
      change: "+8.2%",
      changeType: "positive" as const,
      colorClass: "bg-blue-100 text-blue-600",
      changeClass: "bg-blue-100 text-blue-800"
    },
    {
      title: "% Asistencias Promedio",
      value: `${displayMetrics.avgAttendanceRate}%`,
      icon: Percent,
      change: "+3.1%",
      changeType: "positive" as const,
      colorClass: "bg-yellow-100 text-yellow-600",
      changeClass: "bg-yellow-100 text-yellow-800"
    },
    {
      title: "Nuevos Casos",
      value: displayMetrics.totalNewCases.toString(),
      icon: PlusCircle,
      change: "+15.7%",
      changeType: "positive" as const,
      colorClass: "bg-indigo-100 text-indigo-600",
      changeClass: "bg-indigo-100 text-indigo-800"
    },
    {
      title: "Consultas Programadas",
      value: displayMetrics.totalConsultations.toString(),
      icon: CalendarCheck,
      change: "+22.4%",
      changeType: "positive" as const,
      colorClass: "bg-red-100 text-red-600",
      changeClass: "bg-red-100 text-red-800"
    }
  ];

  const chartPlaceholders = [
    {
      title: "Ingresos Mensuales por Especialista",
      type: "line" as const,
      icon: TrendingUp,
      legend: "Línea de tendencia"
    },
    {
      title: "Nuevos Casos por Mes",
      type: "bar" as const,
      icon: BarChart,
      legend: "Casos mensuales"
    },
    {
      title: "Distribución de Prospectos por Calidad",
      type: "pie" as const,
      icon: PieChart,
      legend: "Calidad de prospectos",
      fullWidth: true
    }
  ];

  if (summaryLoading || specialistsListLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[var(--dashboard-bg)]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-[var(--sidebar-primary)]" />
          <p className="text-gray-600">Cargando datos del dashboard...</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeSection) {
      case "especialistas":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Comparativa de Especialistas - Enero a Agosto 2025
              </h2>
              <p className="text-gray-600 mb-6">
                Análisis detallado del rendimiento por especialista basado en ingresos, casos y satisfacción del cliente.
              </p>
              <SpecialistTable specialists={specialists} isLoading={specialistsLoading} />
            </div>
          </div>
        );
      case "comparacion":
        return (
          <div className="space-y-6">
            <SpecialistComparisonTool 
              specialists={specialistsList || []} 
              comparisonData={specialists || []} 
            />
          </div>
        );
      case "predictivo":
        return (
          <div className="space-y-6">
            <PredictiveAnalysis />
          </div>
        );
      case "performance":
        return (
          <div className="space-y-6">
            <PerformanceAnalysisReal />
          </div>
        );
      case "leads":
        return (
          <div className="space-y-6">
            <LeadConversionOptimizerFinal />
          </div>
        );
      case "propuesta":
        return (
          <div className="space-y-6">
            <StrategicProposalFinal />
          </div>
        );
      case "crm-sync":
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Integración CRM en Tiempo Real</h2>
              <p className="text-gray-600">
                Sincroniza automáticamente tus datos de Zoho CRM para mantener el dashboard actualizado con leads en vivo.
              </p>
            </div>
            <RealTimeSyncPanel />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-3">¿Cómo funciona?</h3>
                <div className="space-y-3 text-sm text-blue-700">
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">1</div>
                    <p>Configura las credenciales de tu CRM Zoho (Client ID, Secret, Refresh Token)</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">2</div>
                    <p>Configura webhooks para recibir actualizaciones automáticas</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">3</div>
                    <p>Los nuevos leads se sincronizan automáticamente al dashboard</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-green-800 mb-3">Beneficios</h3>
                <div className="space-y-2 text-sm text-green-700">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <p>Datos siempre actualizados en tiempo real</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <p>Sin entrada manual de datos</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <p>Análisis más precisos y oportunos</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <p>Automatización completa del proceso</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case "casos":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Gestión de Casos</h2>
            <p className="text-gray-600">Módulo de casos en desarrollo...</p>
          </div>
        );
      case "tendencias":
        return (
          <>
            {/* Analysis Charts */}
            <div className="grid grid-cols-1 gap-6">
              <ConversionFunnelChart 
                selectedSpecialist={selectedSpecialist}
                selectedMonths={selectedMonths}
              />
            </div>

            {/* Bottom Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TrendAnalysisChart 
                selectedSpecialist={selectedSpecialist}
                selectedMonths={selectedMonths}
              />
              <EfficiencyMetricsChart
                selectedSpecialist={selectedSpecialist}
                selectedMonths={selectedMonths}
              />
            </div>

            <div className="grid grid-cols-1 gap-6">
              <AttendanceProspectsChart
                selectedSpecialist={selectedSpecialist}
                selectedMonths={selectedMonths}
              />
            </div>
          </>
        );
      case "source-leads":
        return <SourceLeadsView />;
      case "intakes":
        return <ExcelDataView />;
      default:
        return (
          <>
            {/* Simplified Executive Summary */}
            <ExecutiveSummary 
              summary={summary} 
              specialists={specialists || []}
            />
            
            {/* Compact Filter Controls */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Filtros:</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Especialista:</span>
                  <select
                    value={selectedSpecialist}
                    onChange={(e) => setSelectedSpecialist(e.target.value)}
                    className="text-sm border border-gray-300 rounded px-2 py-1"
                  >
                    <option value="todos">Todos</option>
                    {specialistsList?.map((specialist) => (
                      <option key={specialist.id} value={specialist.id}>
                        {specialist.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Período:</span>
                  <span className="text-sm font-medium text-purple-600">
                    {selectedMonths.length === 0 ? 'Enero - Agosto' : `${selectedMonths.length} meses`}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Datos:</span>
                  <span className="text-sm font-medium text-green-600">
                    {filteredSpecialists.length} especialistas
                  </span>
                </div>
              </div>
            </div>

            {/* Simplified Metrics Cards - Only Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              {metricCards.slice(0, 4).map((card, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <card.icon className={`h-5 w-5 ${card.colorClass.split(' ')[1]}`} />
                    {card.change && (
                      <span className={`text-xs px-2 py-1 rounded-full ${card.changeClass}`}>
                        {card.change}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">{card.title}</p>
                    <p className="text-lg font-bold text-gray-900">{card.value}</p>
                    {card.subtitle && (
                      <p className="text-xs text-gray-500">{card.subtitle}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Essential Charts Only */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
              <RevenueChart selectedSpecialist={selectedSpecialist} selectedMonths={selectedMonths} />
              <NewCasesChart />
            </div>

            {/* Secondary Analysis */}
            <div className="grid grid-cols-1 gap-4">
              <ConversionFunnelChart 
                selectedSpecialist={selectedSpecialist}
                selectedMonths={selectedMonths}
              />
            </div>
          </>
        );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--dashboard-bg)]">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        <Header 
          onMenuClick={() => setIsSidebarOpen(true)} 
          summary={summary}
          specialists={specialists}
        />
        <BreadcrumbNavigation 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />

        <div className="flex-1 overflow-auto p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}