
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Loader2, Calculator, TrendingUp, Award } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

interface SpecialistComparison {
  specialist: {
    id: string;
    name: string;
  };
  metrics: {
    monthlyData: Array<{
      month: number;
      revenue: number;
      completedConsultations: number;
      prospects: number;
    }>;
  };
}

interface EfficiencyMetricsChartProps {
  selectedSpecialist: string;
  selectedMonths: number[];
}

export function EfficiencyMetricsChart({ selectedSpecialist, selectedMonths }: EfficiencyMetricsChartProps) {
  const { data: specialists = [] } = useQuery<SpecialistComparison[]>({
    queryKey: ['/api/dashboard/specialist-comparison'],
    refetchInterval: 30000,
  });

  const processedData = () => {
    const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago"];
    const chartData: any[] = [];

    for (let month = 1; month <= 8; month++) {
      if (selectedMonths.length > 0 && !selectedMonths.includes(month)) {
        continue;
      }

      const filteredSpecialists = specialists.filter((spec) => 
        selectedSpecialist === "todos" || selectedSpecialist === spec.specialist.id
      );

      let totalRevenue = 0;
      let totalConsultations = 0;
      let totalProspects = 0;
      let activeSpecialists = 0;

      filteredSpecialists.forEach((spec) => {
        const monthData = spec.metrics.monthlyData[month - 1];
        if (monthData && monthData.completedConsultations > 0) {
          totalRevenue += monthData.revenue || 0;
          totalConsultations += monthData.completedConsultations || 0;
          totalProspects += monthData.prospects || 0;
          activeSpecialists++;
        }
      });

      if (totalConsultations > 0) {
        chartData.push({
          month: monthNames[month - 1],
          revenuePerConsultation: totalRevenue / totalConsultations,
          prospectsPerConsultation: (totalProspects / totalConsultations) * 100,
          revenuePerSpecialist: activeSpecialists > 0 ? totalRevenue / activeSpecialists : 0,
        });
      }
    }

    return chartData;
  };

  const data = processedData();

  // Calculate summary metrics
  const avgRevenuePerConsultation = data.reduce((sum, d) => sum + d.revenuePerConsultation, 0) / data.length || 0;
  const avgProspectsPerConsultation = data.reduce((sum, d) => sum + d.prospectsPerConsultation, 0) / data.length || 0;
  const avgRevenuePerSpecialist = data.reduce((sum, d) => sum + d.revenuePerSpecialist, 0) / data.length || 0;

  if (!specialists.length || data.length === 0) {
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
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Métricas de Eficiencia</h3>
        <div className="text-sm text-gray-500">
          {selectedSpecialist === "todos" ? "Todos los Especialistas" : 
           specialists.find(s => s.specialist.id === selectedSpecialist)?.specialist.name}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="flex items-center">
            <Calculator className="w-5 h-5 text-blue-600 mr-2" />
            <div>
              <div className="text-sm font-medium text-blue-600">Ingreso por Consulta</div>
              <div className="text-lg font-bold text-blue-800">
                ${avgRevenuePerConsultation.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <div className="flex items-center">
            <TrendingUp className="w-5 h-5 text-green-600 mr-2" />
            <div>
              <div className="text-sm font-medium text-green-600">% Prospectos por Consulta</div>
              <div className="text-lg font-bold text-green-800">
                {avgProspectsPerConsultation.toFixed(1)}%
              </div>
            </div>
          </div>
        </div>

        <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
          <div className="flex items-center">
            <Award className="w-5 h-5 text-orange-600 mr-2" />
            <div>
              <div className="text-sm font-medium text-orange-600">Ingreso por Especialista</div>
              <div className="text-lg font-bold text-orange-800">
                ${avgRevenuePerSpecialist.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Line Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="month" stroke="#666" fontSize={12} />
            <YAxis yAxisId="left" stroke="#666" fontSize={12} />
            <YAxis yAxisId="right" orientation="right" stroke="#666" fontSize={12} />
            <Tooltip 
              formatter={(value: number, name: string) => [
                name.includes('Ingreso') ? `$${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}` : `${value.toFixed(1)}%`,
                name
              ]}
              labelStyle={{ color: '#374151' }}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Legend />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="revenuePerConsultation" 
              stroke="#4F81BD" 
              strokeWidth={3}
              name="Ingreso por Consulta ($)"
              dot={{ fill: '#4F81BD', r: 4 }}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="prospectsPerConsultation" 
              stroke="#9BBB59" 
              strokeWidth={3}
              name="% Prospectos por Consulta"
              dot={{ fill: '#9BBB59', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
