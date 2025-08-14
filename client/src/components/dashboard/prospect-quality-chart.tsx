import { useQuery } from "@tanstack/react-query";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Loader2, Target } from "lucide-react";

interface ProspectQualityChartProps {
  selectedSpecialist: string;
  selectedMonths: number[];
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
  };
}

export function ProspectQualityChart({ selectedSpecialist, selectedMonths }: ProspectQualityChartProps) {
  const { data: specialists = [] } = useQuery<SpecialistComparison[]>({
    queryKey: ['/api/dashboard/specialist-comparison'],
    refetchInterval: 30000,
  });

  // Process data to categorize prospect quality
  const processedData = () => {
    let excelente = 0;
    let bueno = 0;
    let regular = 0;

    specialists.forEach((spec) => {
      // Filter by selected specialist
      if (selectedSpecialist !== "todos" && selectedSpecialist !== spec.specialist.id) {
        return;
      }

      spec.metrics.monthlyData.forEach((monthData) => {
        // Filter by selected months
        if (selectedMonths.length > 0 && !selectedMonths.includes(monthData.month)) {
          return;
        }

        const prospectQuality = monthData.attendance; // Use attendance as proxy for quality
        
        if (prospectQuality >= 85) {
          excelente++;
        } else if (prospectQuality >= 70) {
          bueno++;
        } else {
          regular++;
        }
      });
    });

    return [
      { name: "Excelente", value: excelente, color: "#9BBB59" },
      { name: "Bueno", value: bueno, color: "#4F81BD" },
      { name: "Regular", value: regular, color: "#C0504D" }
    ].filter(item => item.value > 0);
  };

  const data = processedData();
  const total = data.reduce((sum, item) => sum + item.value, 0);

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize={12}
        fontWeight={600}
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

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
        <Target className="h-5 w-5 text-[var(--sidebar-primary)]" />
        <h3 className="text-lg font-semibold text-gray-900">Calidad de Prospectos</h3>
      </div>
      
      {data.length > 0 ? (
        <>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: any) => [`${value} períodos`, 'Cantidad']}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          
          <div className="mt-4 space-y-2">
            {data.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm font-medium text-gray-700">{item.name}</span>
                </div>
                <div className="text-sm text-gray-600">
                  {item.value} ({((item.value / total) * 100).toFixed(1)}%)
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="flex items-center justify-center h-60 text-gray-500">
          <div className="text-center">
            <Target className="h-12 w-12 mx-auto mb-2 text-gray-300" />
            <p>No hay datos para mostrar</p>
            <p className="text-sm">Ajusta los filtros para ver información</p>
          </div>
        </div>
      )}
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="text-sm text-gray-600">
          <span>Total períodos analizados: {total}</span>
        </div>
      </div>
    </div>
  );
}