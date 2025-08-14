import { useQuery } from "@tanstack/react-query";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Loader2, TrendingUp } from "lucide-react";

interface RevenueChartProps {
  selectedSpecialist: string;
  selectedMonths: number[];
}

interface MonthlyData {
  month: string;
  monthNumber: number;
  totalRevenue: number;
  specialists: { [key: string]: number };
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

export function RevenueChart({ selectedSpecialist, selectedMonths }: RevenueChartProps) {
  const { data: specialists = [] } = useQuery<SpecialistComparison[]>({
    queryKey: ['/api/dashboard/specialist-comparison'],
    refetchInterval: 30000,
  });

  // Process data for the chart
  const chartData: MonthlyData[] = [];
  const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago"];
  
  for (let month = 1; month <= 8; month++) {
    // Filter by selected months if any are selected
    if (selectedMonths.length > 0 && !selectedMonths.includes(month)) {
      continue;
    }

    const monthData: MonthlyData = {
      month: monthNames[month - 1],
      monthNumber: month,
      totalRevenue: 0,
      specialists: {}
    };

    specialists.forEach((spec) => {
      const monthlyMetric = spec.metrics.monthlyData.find((m) => m.month === month);
      const revenue = monthlyMetric ? monthlyMetric.revenue : 0;
      
      // Filter by selected specialist
      if (selectedSpecialist === "todos" || selectedSpecialist === spec.specialist.id) {
        monthData.totalRevenue += revenue;
        monthData.specialists[spec.specialist.name] = revenue;
      }
    });

    chartData.push(monthData);
  }

  // Get unique specialist names for the chart
  const specialistNames = Array.from(new Set(
    specialists
      .filter((spec) => selectedSpecialist === "todos" || selectedSpecialist === spec.specialist.id)
      .map((spec) => spec.specialist.name)
  ));

  const colors = ["#4F81BD", "#9BBB59", "#C0504D", "#8064A2", "#F79646", "#2F5597"];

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
        <h3 className="text-lg font-semibold text-gray-900">Ingresos Mensuales (USD)</h3>
        <div className="ml-auto text-sm text-gray-500">
          {selectedSpecialist === "todos" ? "Todos los especialistas" : "Especialista seleccionado"}
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="month" 
            stroke="#666"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#666"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip 
            formatter={(value: any) => [`$${value.toLocaleString('en-US')}`, 'Ingresos']}
            labelFormatter={(label) => `Mes: ${label}`}
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Legend />
          
          {selectedSpecialist === "todos" ? (
            // Show all specialists when "todos" is selected
            specialistNames.map((name, index) => (
              <Line
                key={`line-${index}`}
                type="monotone"
                dataKey={`specialists.${name}`}
                stroke={colors[index % colors.length]}
                strokeWidth={2}
                dot={{ fill: colors[index % colors.length], strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: colors[index % colors.length], strokeWidth: 2 }}
                name={name}
              />
            ))
          ) : (
            // Show total revenue line for single specialist
            <Line
              type="monotone"
              dataKey="totalRevenue"
              stroke="#4F81BD"
              strokeWidth={3}
              dot={{ fill: "#4F81BD", strokeWidth: 2, r: 5 }}
              activeDot={{ r: 7, stroke: "#4F81BD", strokeWidth: 2 }}
              name="Ingresos Total"
            />
          )}
        </LineChart>
      </ResponsiveContainer>
      
      <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
        <span>Período: Enero - Agosto 2025</span>
        <span>Total filtrado: ${chartData.reduce((sum, item) => sum + item.totalRevenue, 0).toLocaleString('en-US')}</span>
      </div>
    </div>
  );
}