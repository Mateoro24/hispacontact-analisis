import { useQuery } from "@tanstack/react-query";
import { ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Loader2, TrendingUp, Users, DollarSign } from "lucide-react";

interface TrendAnalysisChartProps {
  selectedSpecialist: string;
  selectedMonths: number[];
}

interface TrendData {
  month: string;
  monthNumber: number;
  avgRevenue: number;
  avgAttendance: number;
  totalCases: number;
  avgProspectQuality: number;
}

interface SpecialistComparison {
  specialist: {
    id: string;
    name: string;
  };
  metrics: {
    monthlyData: Array<{
      month: number;
      revenue: number;
      cases: number;
      attendance: number;
    }>;
    avgProspectQuality: number;
  };
}

export function TrendAnalysisChart({ selectedSpecialist, selectedMonths }: TrendAnalysisChartProps) {
  const { data: specialists = [] } = useQuery<SpecialistComparison[]>({
    queryKey: ['/api/dashboard/specialist-comparison'],
    refetchInterval: 30000,
  });

  // Process data for trend analysis
  const chartData: TrendData[] = [];
  const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago"];
  
  for (let month = 1; month <= 8; month++) {
    // Filter by selected months if any are selected
    if (selectedMonths.length > 0 && !selectedMonths.includes(month)) {
      continue;
    }

    const filteredSpecialists = specialists.filter((spec) => 
      selectedSpecialist === "todos" || selectedSpecialist === spec.specialist.id
    );

    let totalRevenue = 0;
    let totalAttendance = 0;
    let totalCases = 0;
    let totalProspectQuality = 0;
    let activeSpecialists = 0;

    filteredSpecialists.forEach((spec: any) => {
      const monthlyMetric = spec.metrics.monthlyData.find((m: any) => m.month === month);
      if (monthlyMetric && monthlyMetric.revenue > 0) {
        totalRevenue += monthlyMetric.revenue;
        totalAttendance += monthlyMetric.attendance;
        totalCases += monthlyMetric.cases;
        totalProspectQuality += spec.metrics.avgProspectQuality;
        activeSpecialists++;
      }
    });

    if (activeSpecialists > 0) {
      chartData.push({
        month: monthNames[month - 1],
        monthNumber: month,
        avgRevenue: totalRevenue / activeSpecialists,
        avgAttendance: totalAttendance / activeSpecialists,
        totalCases: totalCases,
        avgProspectQuality: totalProspectQuality / activeSpecialists
      });
    }
  }

  // Calculate trends
  const calculateTrend = (data: number[]) => {
    if (data.length < 2) return 0;
    const first = data[0];
    const last = data[data.length - 1];
    return ((last - first) / first) * 100;
  };

  const revenueTrend = calculateTrend(chartData.map(d => d.avgRevenue));
  const attendanceTrend = calculateTrend(chartData.map(d => d.avgAttendance));
  const casesTrend = calculateTrend(chartData.map(d => d.totalCases));

  if (!specialists.length) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-center h-80">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="h-5 w-5 text-[var(--sidebar-primary)]" />
        <h3 className="text-lg font-semibold text-gray-900">Análisis de Tendencias</h3>
        <div className="ml-auto text-sm text-gray-500">
          Evolución comparativa mensual
        </div>
      </div>
      
      {chartData.length > 0 ? (
        <>
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="month" 
                stroke="#666"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                yAxisId="left"
                stroke="#666"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                stroke="#666"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value.toFixed(0)}%`}
              />
              <Tooltip 
                formatter={(value: any, name: string) => {
                  if (name === 'Ingreso Promedio') return [`$${value.toLocaleString()}`, name];
                  if (name === 'Asistencia Promedio') return [`${value.toFixed(1)}%`, name];
                  if (name === 'Total Casos') return [`${value} casos`, name];
                  return [value, name];
                }}
                labelFormatter={(label) => `Mes: ${label}`}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend />
              
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="avgRevenue"
                fill="#4F81BD"
                fillOpacity={0.1}
                stroke="#4F81BD"
                strokeWidth={2}
                name="Ingreso Promedio"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="avgAttendance"
                stroke="#9BBB59"
                strokeWidth={2}
                dot={{ fill: "#9BBB59", strokeWidth: 2, r: 4 }}
                name="Asistencia Promedio"
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="totalCases"
                stroke="#8064A2"
                strokeWidth={2}
                dot={{ fill: "#8064A2", strokeWidth: 2, r: 4 }}
                name="Total Casos"
              />
            </ComposedChart>
          </ResponsiveContainer>
          
          {/* Trend Indicators */}
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="h-4 w-4" style={{ color: '#4F81BD' }} />
                <span className="text-sm font-medium" style={{ color: '#2F5597' }}>Tendencia Ingresos</span>
              </div>
              <div className={`text-lg font-bold ${revenueTrend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {revenueTrend >= 0 ? '+' : ''}{revenueTrend.toFixed(1)}%
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <Users className="h-4 w-4" style={{ color: '#9BBB59' }} />
                <span className="text-sm font-medium" style={{ color: '#6B8E23' }}>Tendencia Asistencia</span>
              </div>
              <div className={`text-lg font-bold ${attendanceTrend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {attendanceTrend >= 0 ? '+' : ''}{attendanceTrend.toFixed(1)}%
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="h-4 w-4" style={{ color: '#8064A2' }} />
                <span className="text-sm font-medium" style={{ color: '#5B4A73' }}>Tendencia Casos</span>
              </div>
              <div className={`text-lg font-bold ${casesTrend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {casesTrend >= 0 ? '+' : ''}{casesTrend.toFixed(1)}%
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="flex items-center justify-center h-60 text-gray-500">
          <div className="text-center">
            <TrendingUp className="h-12 w-12 mx-auto mb-2 text-gray-300" />
            <p>No hay datos para mostrar</p>
            <p className="text-sm">Selecciona un período para ver el análisis de tendencias</p>
          </div>
        </div>
      )}
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="text-sm text-gray-600">
          <span>Análisis basado en {chartData.length} meses de datos</span>
        </div>
      </div>
    </div>
  );
}