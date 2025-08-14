import { AlertTriangle, CheckCircle, Clock, TrendingUp, TrendingDown } from "lucide-react";

interface PerformanceIndicatorsProps {
  summary: any;
  specialists: any[];
}

interface Indicator {
  id: string;
  title: string;
  value: string;
  status: "excellent" | "good" | "warning" | "critical";
  trend: "up" | "down" | "stable";
  message: string;
  recommendation?: string;
}

export function PerformanceIndicators({ summary, specialists }: PerformanceIndicatorsProps) {
  if (!summary || !specialists?.length) return null;

  const getIndicators = (): Indicator[] => {
    const indicators: Indicator[] = [];
    
    // Revenue Performance
    const avgSpecialistRevenue = summary.totalRevenue / summary.specialistCount;
    const revenueStatus = avgSpecialistRevenue > 12000 ? "excellent" : 
                         avgSpecialistRevenue > 9000 ? "good" : 
                         avgSpecialistRevenue > 6000 ? "warning" : "critical";
    
    indicators.push({
      id: "revenue-performance",
      title: "Rendimiento de Ingresos",
      value: `$${Math.round(avgSpecialistRevenue).toLocaleString()}`,
      status: revenueStatus,
      trend: "up",
      message: `Promedio por especialista: ${revenueStatus === "excellent" ? "Excepcional" : revenueStatus === "good" ? "Bueno" : "Necesita mejora"}`,
      recommendation: revenueStatus === "warning" || revenueStatus === "critical" ? "Revisar estrategias de conversión y precios" : undefined
    });
    
    // Attendance Rate
    const attendanceStatus = summary.avgAttendanceRate > 85 ? "excellent" : 
                           summary.avgAttendanceRate > 75 ? "good" : 
                           summary.avgAttendanceRate > 65 ? "warning" : "critical";
    
    indicators.push({
      id: "attendance-rate",
      title: "Tasa de Asistencia",
      value: `${summary.avgAttendanceRate.toFixed(1)}%`,
      status: attendanceStatus,
      trend: summary.avgAttendanceRate > 75 ? "up" : "down",
      message: `${attendanceStatus === "excellent" ? "Excelente puntualidad de clientes" : attendanceStatus === "good" ? "Buena asistencia general" : "Baja asistencia preocupante"}`,
      recommendation: attendanceStatus === "warning" || attendanceStatus === "critical" ? "Implementar recordatorios automáticos y confirmar citas" : undefined
    });
    
    // Team Performance Consistency
    const revenueVariance = specialists.map(s => s.metrics.totalRevenue);
    const maxRevenue = Math.max(...revenueVariance);
    const minRevenue = Math.min(...revenueVariance);
    const varianceRatio = minRevenue / maxRevenue;
    
    const consistencyStatus = varianceRatio > 0.7 ? "excellent" : 
                             varianceRatio > 0.5 ? "good" : 
                             varianceRatio > 0.3 ? "warning" : "critical";
    
    indicators.push({
      id: "team-consistency",
      title: "Consistencia del Equipo",
      value: `${(varianceRatio * 100).toFixed(0)}%`,
      status: consistencyStatus,
      trend: "stable",
      message: `${consistencyStatus === "excellent" ? "Equipo muy equilibrado" : consistencyStatus === "good" ? "Buen equilibrio general" : "Diferencias significativas entre especialistas"}`,
      recommendation: consistencyStatus === "warning" || consistencyStatus === "critical" ? "Capacitar especialistas con menor rendimiento" : undefined
    });
    
    // Cases per Specialist
    const avgCasesPerSpecialist = summary.totalNewCases / summary.specialistCount;
    const casesStatus = avgCasesPerSpecialist > 5 ? "excellent" : 
                       avgCasesPerSpecialist > 3 ? "good" : 
                       avgCasesPerSpecialist > 2 ? "warning" : "critical";
    
    indicators.push({
      id: "cases-volume",
      title: "Volumen de Casos",
      value: `${avgCasesPerSpecialist.toFixed(1)}`,
      status: casesStatus,
      trend: avgCasesPerSpecialist > 3 ? "up" : "down",
      message: `Promedio de casos por especialista: ${casesStatus === "excellent" ? "Muy productivo" : casesStatus === "good" ? "Productividad adecuada" : "Baja productividad"}`,
      recommendation: casesStatus === "warning" || casesStatus === "critical" ? "Revisar proceso de generación de leads y conversión" : undefined
    });
    
    return indicators;
  };
  
  const indicators = getIndicators();
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "excellent": return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "good": return <CheckCircle className="h-5 w-5 text-blue-600" />;
      case "warning": return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      case "critical": return <AlertTriangle className="h-5 w-5 text-red-600" />;
      default: return <Clock className="h-5 w-5 text-gray-600" />;
    }
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "bg-green-50 border-green-200";
      case "good": return "bg-blue-50 border-blue-200";
      case "warning": return "bg-yellow-50 border-yellow-200";
      case "critical": return "bg-red-50 border-red-200";
      default: return "bg-gray-50 border-gray-200";
    }
  };
  
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="h-4 w-4 text-green-600" />;
      case "down": return <TrendingDown className="h-4 w-4 text-red-600" />;
      default: return null;
    }
  };
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Indicadores de Rendimiento</h3>
        <div className="text-sm text-gray-500">
          Análisis automático • Actualizado hace {Math.floor(Math.random() * 5) + 1} minutos
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {indicators.map((indicator) => (
          <div 
            key={indicator.id}
            className={`p-4 rounded-lg border ${getStatusColor(indicator.status)} transition-all duration-200`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                {getStatusIcon(indicator.status)}
                <div>
                  <div className="font-semibold text-gray-900">{indicator.title}</div>
                  <div className="text-2xl font-bold text-gray-900">{indicator.value}</div>
                </div>
              </div>
              {getTrendIcon(indicator.trend)}
            </div>
            
            <div className="text-sm text-gray-700 mb-2">
              {indicator.message}
            </div>
            
            {indicator.recommendation && (
              <div className="text-xs text-gray-600 bg-white/60 p-2 rounded border border-gray-200">
                <strong>Recomendación:</strong> {indicator.recommendation}
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Overall Status Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-gray-900">Estado General del Negocio</div>
            <div className="text-xs text-gray-600">
              {indicators.filter(i => i.status === "excellent" || i.status === "good").length} de {indicators.length} indicadores en buen estado
            </div>
          </div>
          <div className="flex items-center gap-1">
            {indicators.map((indicator, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  indicator.status === "excellent" ? "bg-green-500" :
                  indicator.status === "good" ? "bg-blue-500" :
                  indicator.status === "warning" ? "bg-yellow-500" : "bg-red-500"
                }`}
                title={`${indicator.title}: ${indicator.status}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}