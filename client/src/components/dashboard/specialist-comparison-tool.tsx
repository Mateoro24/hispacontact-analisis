import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Users, TrendingUp, TrendingDown, ArrowUp, ArrowDown, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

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

interface SpecialistComparisonToolProps {
  specialists: Specialist[];
  comparisonData: SpecialistComparison[];
}

export default function SpecialistComparisonTool({ 
  specialists, 
  comparisonData 
}: SpecialistComparisonToolProps) {
  const [selectedSpecialist1, setSelectedSpecialist1] = useState<string>("");
  const [selectedSpecialist2, setSelectedSpecialist2] = useState<string>("");

  const specialist1Data = useMemo(() => {
    return comparisonData.find(item => item.specialist.name === selectedSpecialist1);
  }, [selectedSpecialist1, comparisonData]);

  const specialist2Data = useMemo(() => {
    return comparisonData.find(item => item.specialist.name === selectedSpecialist2);
  }, [selectedSpecialist2, comparisonData]);

  const getComparisonIcon = (value1: number, value2: number) => {
    if (value1 > value2) return <ArrowUp className="h-4 w-4 text-green-500" />;
    if (value1 < value2) return <ArrowDown className="h-4 w-4 text-red-500" />;
    return <Minus className="h-4 w-4 text-gray-500" />;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const showComparison = selectedSpecialist1 && selectedSpecialist2 && specialist1Data && specialist2Data;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Comparación de Especialistas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Especialista 1</label>
              <Select value={selectedSpecialist1} onValueChange={setSelectedSpecialist1}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar especialista" />
                </SelectTrigger>
                <SelectContent>
                  {specialists.map((specialist) => (
                    <SelectItem key={specialist.name} value={specialist.name}>
                      {specialist.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Especialista 2</label>
              <Select value={selectedSpecialist2} onValueChange={setSelectedSpecialist2}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar especialista" />
                </SelectTrigger>
                <SelectContent>
                  {specialists.map((specialist) => (
                    <SelectItem key={specialist.name} value={specialist.name}>
                      {specialist.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {!showComparison ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Users className="h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Selecciona dos especialistas para comparar
              </h3>
              <p className="text-sm text-gray-500">
                Elige los especialistas en los menús desplegables de arriba
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Comparison Header */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">{specialist1Data.specialist.name}</h3>
                  <Badge variant="secondary">{specialist1Data.specialist.department}</Badge>
                </div>
                <div className="flex items-center justify-center">
                  <div className="text-2xl font-bold text-gray-400">VS</div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">{specialist2Data.specialist.name}</h3>
                  <Badge variant="secondary">{specialist2Data.specialist.department}</Badge>
                </div>
              </div>

              {/* Key Metrics Comparison */}
              <div className="grid gap-4">
                <h4 className="font-semibold text-md">Métricas Principales</h4>

                {/* Total Revenue */}
                <div className="grid grid-cols-3 gap-4 items-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(specialist1Data.metrics.totalRevenue)}
                    </div>
                    <div className="text-sm text-gray-500">Ingresos Totales</div>
                  </div>
                  <div className="flex justify-center">
                    {getComparisonIcon(specialist1Data.metrics.totalRevenue, specialist2Data.metrics.totalRevenue)}
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(specialist2Data.metrics.totalRevenue)}
                    </div>
                    <div className="text-sm text-gray-500">Ingresos Totales</div>
                  </div>
                </div>

                {/* Total Cases */}
                <div className="grid grid-cols-3 gap-4 items-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {specialist1Data.metrics.totalCases}
                    </div>
                    <div className="text-sm text-gray-500">Nuevos Casos</div>
                  </div>
                  <div className="flex justify-center">
                    {getComparisonIcon(specialist1Data.metrics.totalCases, specialist2Data.metrics.totalCases)}
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {specialist2Data.metrics.totalCases}
                    </div>
                    <div className="text-sm text-gray-500">Nuevos Casos</div>
                  </div>
                </div>

                {/* Attendance Rate */}
                <div className="grid grid-cols-3 gap-4 items-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {formatPercentage(specialist1Data.metrics.avgAttendance)}
                    </div>
                    <div className="text-sm text-gray-500">% Asistencias</div>
                  </div>
                  <div className="flex justify-center">
                    {getComparisonIcon(specialist1Data.metrics.avgAttendance, specialist2Data.metrics.avgAttendance)}
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {formatPercentage(specialist2Data.metrics.avgAttendance)}
                    </div>
                    <div className="text-sm text-gray-500">% Asistencias</div>
                  </div>
                </div>

                {/* Prospect Quality */}
                <div className="grid grid-cols-3 gap-4 items-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {formatPercentage(specialist1Data.metrics.avgProspectQuality)}
                    </div>
                    <div className="text-sm text-gray-500">% Buen Prospecto</div>
                  </div>
                  <div className="flex justify-center">
                    {getComparisonIcon(specialist1Data.metrics.avgProspectQuality, specialist2Data.metrics.avgProspectQuality)}
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {formatPercentage(specialist2Data.metrics.avgProspectQuality)}
                    </div>
                    <div className="text-sm text-gray-500">% Buen Prospecto</div>
                  </div>
                </div>

                {/* Completed Consultations */}
                <div className="grid grid-cols-3 gap-4 items-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-indigo-600">
                      {specialist1Data.metrics.totalCompletedConsultations}
                    </div>
                    <div className="text-sm text-gray-500">Consultas Completadas</div>
                  </div>
                  <div className="flex justify-center">
                    {getComparisonIcon(specialist1Data.metrics.totalCompletedConsultations, specialist2Data.metrics.totalCompletedConsultations)}
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-indigo-600">
                      {specialist2Data.metrics.totalCompletedConsultations}
                    </div>
                    <div className="text-sm text-gray-500">Consultas Completadas</div>
                  </div>
                </div>

                {/* Initial Payments */}
                <div className="grid grid-cols-3 gap-4 items-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-600">
                      {formatCurrency(specialist1Data.metrics.totalInitialPayments)}
                    </div>
                    <div className="text-sm text-gray-500">Pagos Iniciales</div>
                  </div>
                  <div className="flex justify-center">
                    {getComparisonIcon(specialist1Data.metrics.totalInitialPayments, specialist2Data.metrics.totalInitialPayments)}
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-600">
                      {formatCurrency(specialist2Data.metrics.totalInitialPayments)}
                    </div>
                    <div className="text-sm text-gray-500">Pagos Iniciales</div>
                  </div>
                </div>
              </div>

              {/* Performance Summary */}
              <div className="border-t pt-4">
                <h4 className="font-semibold text-md mb-4">Resumen de Rendimiento</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="pt-4">
                      <h5 className="font-medium mb-2">{specialist1Data.specialist.name}</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Eficiencia de conversión:</span>
                          <span className="font-medium">
                            {((specialist1Data.metrics.totalCases / specialist1Data.metrics.totalCompletedConsultations) * 100).toFixed(1)}%
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Promedio mensual ingresos:</span>
                          <span className="font-medium">
                            {formatCurrency(specialist1Data.metrics.totalRevenue / 8)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total prospectos:</span>
                          <span className="font-medium">{specialist1Data.metrics.totalProspects}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="pt-4">
                      <h5 className="font-medium mb-2">{specialist2Data.specialist.name}</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Eficiencia de conversión:</span>
                          <span className="font-medium">
                            {((specialist2Data.metrics.totalCases / specialist2Data.metrics.totalCompletedConsultations) * 100).toFixed(1)}%
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Promedio mensual ingresos:</span>
                          <span className="font-medium">
                            {formatCurrency(specialist2Data.metrics.totalRevenue / 8)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total prospectos:</span>
                          <span className="font-medium">{specialist2Data.metrics.totalProspects}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}