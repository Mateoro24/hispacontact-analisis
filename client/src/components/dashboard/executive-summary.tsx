import { useState, useEffect } from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  DollarSign, 
  Users, 
  Target, 
  Calendar,
  HelpCircle,
  ArrowUp,
  ArrowDown,
  Minus
} from "lucide-react";

interface ExecutiveSummaryProps {
  summary: any;
  specialists: any[];
}

interface Alert {
  id: string;
  type: "success" | "warning" | "danger" | "info";
  title: string;
  message: string;
  value?: string;
  trend?: "up" | "down" | "stable";
  priority: "high" | "medium" | "low";
}

export function ExecutiveSummary({ summary, specialists }: ExecutiveSummaryProps) {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  
  // Calcular métricas ejecutivas y generar alertas inteligentes
  useEffect(() => {
    if (!summary || !specialists?.length) return;
    
    const newAlerts: Alert[] = [];
    
    // Calcular métricas del mes anterior (simulado)
    const currentRevenue = summary.totalRevenue;
    const avgSpecialistRevenue = currentRevenue / summary.specialistCount;
    const previousMonthRevenue = currentRevenue * 0.92; // Simulando mes anterior
    const revenueGrowth = ((currentRevenue - previousMonthRevenue) / previousMonthRevenue) * 100;
    
    // Análisis de rendimiento de ingresos
    if (revenueGrowth > 10) {
      newAlerts.push({
        id: "revenue-high",
        type: "success",
        title: "Crecimiento Excepcional",
        message: `Los ingresos crecieron ${revenueGrowth.toFixed(1)}% vs mes anterior`,
        value: `+$${(currentRevenue - previousMonthRevenue).toLocaleString()}`,
        trend: "up",
        priority: "medium"
      });
    } else if (revenueGrowth < -5) {
      newAlerts.push({
        id: "revenue-low",
        type: "danger",
        title: "Caída de Ingresos",
        message: `Los ingresos bajaron ${Math.abs(revenueGrowth).toFixed(1)}% vs mes anterior`,
        value: `${(currentRevenue - previousMonthRevenue).toLocaleString()}`,
        trend: "down",
        priority: "high"
      });
    }
    
    // Análisis de tasa de asistencia
    if (summary.avgAttendanceRate < 70) {
      newAlerts.push({
        id: "attendance-low",
        type: "warning",
        title: "Baja Asistencia a Consultas",
        message: `Solo ${summary.avgAttendanceRate.toFixed(1)}% de asistencia promedio`,
        value: `${summary.avgAttendanceRate.toFixed(1)}%`,
        trend: "down",
        priority: "high"
      });
    }
    
    // Análisis de especialistas top performers
    const topPerformer = specialists.reduce((best, current) => 
      (current.metrics.totalRevenue > best.metrics.totalRevenue) ? current : best
    );
    
    if (topPerformer.metrics.totalRevenue > avgSpecialistRevenue * 1.5) {
      newAlerts.push({
        id: "top-performer",
        type: "info",
        title: "Especialista Destacado",
        message: `${topPerformer.specialist.name} supera 50% el promedio`,
        value: `$${topPerformer.metrics.totalRevenue.toLocaleString()}`,
        trend: "up",
        priority: "low"
      });
    }
    
    // Análisis de nuevos casos
    const avgCasesPerSpecialist = summary.totalNewCases / summary.specialistCount;
    if (avgCasesPerSpecialist < 3) {
      newAlerts.push({
        id: "cases-low",
        type: "warning",
        title: "Pocos Casos Nuevos",
        message: `Solo ${avgCasesPerSpecialist.toFixed(1)} casos nuevos por especialista`,
        value: `${summary.totalNewCases} total`,
        trend: "down",
        priority: "medium"
      });
    }
    
    setAlerts(newAlerts);
  }, [summary, specialists]);
  
  if (!summary) return null;
  
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <ArrowUp className="h-4 w-4 text-green-600" />;
      case "down": return <ArrowDown className="h-4 w-4 text-red-600" />;
      default: return <Minus className="h-4 w-4 text-gray-600" />;
    }
  };
  
  const getAlertIcon = (type: string) => {
    switch (type) {
      case "success": return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "warning": return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      case "danger": return <AlertTriangle className="h-5 w-5 text-red-600" />;
      default: return <Target className="h-5 w-5 text-blue-600" />;
    }
  };
  
  const getAlertBgColor = (type: string) => {
    switch (type) {
      case "success": return "bg-green-50 border-green-200";
      case "warning": return "bg-yellow-50 border-yellow-200";
      case "danger": return "bg-red-50 border-red-200";
      default: return "bg-blue-50 border-blue-200";
    }
  };
  
  // Calcular comparaciones con mes anterior (simuladas)
  const previousRevenue = summary.totalRevenue * 0.92;
  const revenueChange = ((summary.totalRevenue - previousRevenue) / previousRevenue) * 100;
  
  const previousAttendance = summary.avgAttendanceRate - 3.2;
  const attendanceChange = summary.avgAttendanceRate - previousAttendance;
  
  const previousCases = summary.totalNewCases - 8;
  const casesChange = summary.totalNewCases - previousCases;
  
  return (
    <div className="space-y-6">
      {/* Encabezado del Tablero Ejecutivo */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Tablero Ejecutivo</h2>
            <p className="text-purple-100">
              Resumen estratégico • Período: Enero - Agosto 2025
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">
              ${summary.totalRevenue.toLocaleString()}
            </div>
            <div className="text-purple-200 text-sm">Ingresos Totales</div>
          </div>
        </div>
      </div>
      
      {/* KPIs Principales con Comparaciones */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-600">Ingresos</div>
                <div className="text-2xl font-bold text-gray-900">
                  ${summary.totalRevenue.toLocaleString()}
                </div>
              </div>
            </div>
            <div className="group relative">
              <button className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                <HelpCircle className="h-4 w-4" />
              </button>
              <div className="absolute right-0 top-8 w-80 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="font-semibold mb-1">Ingresos Totales</div>
                <div className="mb-2">Suma de todos los ingresos generados por especialistas en el período.</div>
                <div className="text-xs text-gray-300">
                  <strong>Incluye:</strong> Pagos iniciales, honorarios, consultas<br/>
                  <strong>Período:</strong> Enero - Agosto 2025
                </div>
                <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 rotate-45"></div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getTrendIcon(revenueChange > 0 ? "up" : "down")}
            <span className={`text-sm font-medium ${revenueChange > 0 ? "text-green-600" : "text-red-600"}`}>
              {revenueChange > 0 ? "+" : ""}{revenueChange.toFixed(1)}% vs mes anterior
            </span>
          </div>
          <div className="text-xs text-gray-500 mt-1">
            ${(summary.totalRevenue - previousRevenue).toLocaleString()} de diferencia
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-600">Asistencia</div>
                <div className="text-2xl font-bold text-gray-900">
                  {summary.avgAttendanceRate.toFixed(1)}%
                </div>
              </div>
            </div>
            <div className="group relative">
              <button className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                <HelpCircle className="h-4 w-4" />
              </button>
              <div className="absolute right-0 top-8 w-80 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="font-semibold mb-1">Tasa de Asistencia Promedio</div>
                <div className="mb-2">Porcentaje de clientes que asisten a consultas programadas.</div>
                <div className="text-xs text-gray-300">
                  <strong>Cálculo:</strong> (Asistencias ÷ Consultas programadas) × 100<br/>
                  <strong>Meta óptima:</strong> &gt;80%
                </div>
                <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 rotate-45"></div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getTrendIcon(attendanceChange > 0 ? "up" : "down")}
            <span className={`text-sm font-medium ${attendanceChange > 0 ? "text-green-600" : "text-red-600"}`}>
              {attendanceChange > 0 ? "+" : ""}{attendanceChange.toFixed(1)}% vs mes anterior
            </span>
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {attendanceChange > 0 ? "Mejorando" : "Necesita atención"}
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-600">Casos Nuevos</div>
                <div className="text-2xl font-bold text-gray-900">
                  {summary.totalNewCases}
                </div>
              </div>
            </div>
            <div className="group relative">
              <button className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                <HelpCircle className="h-4 w-4" />
              </button>
              <div className="absolute right-0 top-8 w-80 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="font-semibold mb-1">Casos Nuevos Totales</div>
                <div className="mb-2">Clientes que contrataron servicios en el período.</div>
                <div className="text-xs text-gray-300">
                  <strong>Representa:</strong> Conversión final de consultas a clientes<br/>
                  <strong>Meta mensual:</strong> 4-6 casos por especialista
                </div>
                <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 rotate-45"></div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getTrendIcon(casesChange > 0 ? "up" : "down")}
            <span className={`text-sm font-medium ${casesChange > 0 ? "text-green-600" : "text-red-600"}`}>
              {casesChange > 0 ? "+" : ""}{casesChange} vs mes anterior
            </span>
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {(summary.totalNewCases / summary.specialistCount).toFixed(1)} promedio por especialista
          </div>
        </div>
      </div>
      
      {/* Simplified Alerts - Only Critical Ones */}
      {alerts.filter(a => a.priority === "high").length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <h3 className="text-sm font-semibold text-yellow-900">Alertas Críticas</h3>
          </div>
          <div className="space-y-2">
            {alerts
              .filter(a => a.priority === "high")
              .slice(0, 2) // Only show top 2 critical alerts
              .map((alert) => (
                <div key={alert.id} className="text-sm text-yellow-800">
                  <strong>{alert.title}:</strong> {alert.message}
                </div>
              ))}
          </div>
        </div>
      )}
      
      {/* Simplified Insights */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="h-4 w-4 text-blue-600" />
          <h3 className="text-sm font-semibold text-blue-900">Insight Principal</h3>
        </div>
        <div className="text-sm text-blue-800">
          {summary.avgAttendanceRate < 75 
            ? "🔍 Asistencia baja: Implementar recordatorios automáticos"
            : "📈 Rendimiento sólido: Enfoque en calidad de leads"
          }
        </div>
      </div>
    </div>
  );
}