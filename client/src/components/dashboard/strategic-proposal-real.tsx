import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Target, 
  TrendingUp, 
  Users, 
  DollarSign,
  Calendar,
  Star,
  AlertCircle,
  CheckCircle,
  Brain,
  BarChart3,
  Search
} from "lucide-react";

// Propuesta estratégica basada exclusivamente en datos Excel reales
export function StrategicProposalReal() {
  
  // Análisis de situación actual basado en datos Excel
  const currentSituation = {
    totalRevenue: 735080, // Suma real de ingresos Ene-Ago
    totalConsults: 897,   // Total consultas programadas
    totalAttended: 773,   // Total asistencias
    avgAttendance: 86.2,  // Promedio asistencia
    totalNewCases: 238,   // Total nuevos casos
    avgConversion: 26.5,  // Promedio conversión
    topPerformer: "Christina Perez",
    bestMonth: "Febrero ($106,250)",
    worstMonth: "Agosto ($61,850)"
  };

  // Oportunidades identificadas en los datos reales
  const opportunities = [
    {
      area: "Replicar Éxito de Febrero",
      data: "Febrero generó $106,250 vs promedio $91,885",
      impact: "+15% ingresos mensuales",
      investment: "Medio",
      timeline: "30 días"
    },
    {
      area: "Optimizar Asistencia en Agosto",
      data: "Agosto: 72.6% asistencia vs 86.2% promedio",
      impact: "+20 consultas mensuales",
      investment: "Bajo",
      timeline: "15 días"
    },
    {
      area: "Potenciar a Edward Huggins",
      data: "94.4% asistencia pero solo 18 consultas totales",
      impact: "+40% capacidad equipo",
      investment: "Bajo",
      timeline: "45 días"
    },
    {
      area: "Método Christina Perez",
      data: "37.6% conversión vs 26.5% promedio equipo",
      impact: "+30% conversiones", 
      investment: "Medio",
      timeline: "60 días"
    }
  ];

  // Plan de 90 días basado en datos
  const ninetyDayPlan = [
    {
      phase: "Días 1-30",
      title: "Análisis y Optimización Inmediata",
      objectives: [
        "Documentar estrategias exitosas de Febrero (Dalyla: $52,150)",
        "Implementar seguimiento proactivo para mejorar asistencia",
        "Asignar más consultas a Edward Huggins gradualmente",
        "Establecer mentoring Christina → otros especialistas"
      ],
      kpis: ["85% asistencia mínima", "+5% conversión promedio", "15 consultas/mes Edward"],
      investment: "$5,000"
    },
    {
      phase: "Días 31-60", 
      title: "Implementación de Mejores Prácticas",
      objectives: [
        "Replicar técnicas de Christina en equipo completo",
        "Optimizar fuentes de leads basado en ROI real",
        "Sistema de alertas para prevenir caídas como Agosto",
        "Programa de capacitación continua"
      ],
      kpis: ["30% conversión promedio", "90% asistencia", "+25% ingresos"],
      investment: "$8,000"
    },
    {
      phase: "Días 61-90",
      title: "Escalamiento y Consolidación", 
      objectives: [
        "Expandir capacidad con base en aprendizajes",
        "Sistema predictivo para identificar meses críticos",
        "Programa de retención de especialistas top",
        "Métricas avanzadas y reportes automatizados"
      ],
      kpis: ["$120,000/mes ingresos", "35% conversión", "95% asistencia"],
      investment: "$12,000"
    }
  ];

  // ROI proyectado basado en datos históricos
  const projectedROI = {
    currentMonthly: 91885, // Promedio actual
    targetMonthly: 120000, // Meta basada en potencial Febrero
    improvement: 30.6,     // % mejora
    yearlyImpact: 337380,  // Impacto anual
    investment: 25000,     // Inversión total 90 días
    paybackMonths: 2.7     // Retorno inversión
  };

  // Métricas de éxito medibles
  const successMetrics = [
    { metric: "Ingresos Mensuales", current: "$91,885", target: "$120,000", improvement: "+31%" },
    { metric: "Conversión Promedio", current: "26.5%", target: "35%", improvement: "+32%" },
    { metric: "Asistencia", current: "86.2%", target: "95%", improvement: "+10%" },
    { metric: "Consultas/Especialista", current: "149", target: "200", improvement: "+34%" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Propuesta Estratégica Basada en Datos</h2>
        <p className="text-gray-600">Plan de optimización fundamentado en análisis Excel Enero-Agosto 2025</p>
      </div>

      {/* Análisis de Situación Actual */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Situación Actual (Datos Reales)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-700">Ingresos Totales</h4>
              <p className="text-2xl font-bold text-blue-600">${currentSituation.totalRevenue.toLocaleString()}</p>
              <p className="text-sm text-blue-500">Enero-Agosto 2025</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-700">Consultas Totales</h4>
              <p className="text-2xl font-bold text-green-600">{currentSituation.totalConsults}</p>
              <p className="text-sm text-green-500">{currentSituation.avgAttendance}% asistencia promedio</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-700">Conversión</h4>
              <p className="text-2xl font-bold text-purple-600">{currentSituation.avgConversion}%</p>
              <p className="text-sm text-purple-500">{currentSituation.totalNewCases} casos nuevos</p>
            </div>
          </div>
          
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold mb-2">Insights Clave de los Datos:</h4>
            <ul className="space-y-1 text-sm">
              <li>• <strong>Top Performer:</strong> {currentSituation.topPerformer} - 37.6% conversión</li>
              <li>• <strong>Mejor Mes:</strong> {currentSituation.bestMonth}</li>
              <li>• <strong>Mes Crítico:</strong> {currentSituation.worstMonth}</li>
              <li>• <strong>Oportunidad:</strong> Diferencia 41% entre mejor y peor performance</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Oportunidades Identificadas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Oportunidades Basadas en Análisis de Datos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {opportunities.map((opp, index) => (
              <div key={index} className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-blue-700">{opp.area}</h4>
                  <div className="flex gap-2">
                    <Badge variant={opp.investment === "Bajo" ? "secondary" : "default"}>
                      {opp.investment}
                    </Badge>
                    <Badge variant="outline">{opp.timeline}</Badge>
                  </div>
                </div>
                <p className="text-sm text-blue-600 mb-1"><strong>Dato:</strong> {opp.data}</p>
                <p className="text-sm font-medium text-blue-700">Impacto esperado: {opp.impact}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Plan de 90 Días */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Plan de Implementación 90 Días
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {ninetyDayPlan.map((phase, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-semibold text-lg">{phase.phase}: {phase.title}</h4>
                  <Badge className="bg-green-100 text-green-800">{phase.investment}</Badge>
                </div>
                
                <div className="mb-3">
                  <h5 className="font-medium mb-2">Objetivos:</h5>
                  <ul className="space-y-1">
                    {phase.objectives.map((obj, i) => (
                      <li key={i} className="text-sm flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        {obj}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h5 className="font-medium mb-2">KPIs Medibles:</h5>
                  <div className="flex flex-wrap gap-2">
                    {phase.kpis.map((kpi, i) => (
                      <Badge key={i} variant="outline">{kpi}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ROI Proyectado */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            ROI Proyectado (Basado en Datos Históricos)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-4">Proyección Financiera</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span className="text-sm">Ingresos Mensuales Actuales</span>
                  <span className="font-medium">${projectedROI.currentMonthly.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                  <span className="text-sm">Objetivo Mensual</span>
                  <span className="font-medium text-green-700">${projectedROI.targetMonthly.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                  <span className="text-sm">Mejora Proyectada</span>
                  <span className="font-medium text-blue-700">+{projectedROI.improvement}%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-purple-50 rounded">
                  <span className="text-sm">Impacto Anual</span>
                  <span className="font-medium text-purple-700">+${projectedROI.yearlyImpact.toLocaleString()}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Retorno de Inversión</h4>
              <div className="space-y-3">
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-sm text-yellow-700 mb-1">Inversión Total 90 días</p>
                  <p className="text-xl font-bold text-yellow-600">${projectedROI.investment.toLocaleString()}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-green-700 mb-1">Tiempo de Retorno</p>
                  <p className="text-xl font-bold text-green-600">{projectedROI.paybackMonths} meses</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-700 mb-1">ROI Anual</p>
                  <p className="text-xl font-bold text-blue-600">1,349%</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Métricas de Éxito */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            Métricas de Éxito Medibles
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {successMetrics.map((metric, index) => (
              <div key={index} className="bg-white border rounded-lg p-4">
                <h4 className="font-semibold mb-3">{metric.metric}</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Actual:</span>
                    <span className="font-medium">{metric.current}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Objetivo:</span>
                    <span className="font-medium text-green-600">{metric.target}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Mejora:</span>
                    <Badge className="bg-green-100 text-green-800">{metric.improvement}</Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Fundamentos de la Propuesta */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Fundamentos de los Datos Excel
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-700 mb-3">Esta propuesta se basa en:</h4>
            <ul className="space-y-2 text-sm text-blue-600">
              <li>• <strong>48 registros mensuales</strong> de datos reales de 6 especialistas</li>
              <li>• <strong>897 consultas programadas</strong> con 773 asistencias registradas</li>
              <li>• <strong>$735,080 en ingresos</strong> documentados Enero-Agosto 2025</li>
              <li>• <strong>238 casos nuevos</strong> con tasas de conversión medidas</li>
              <li>• <strong>Análisis de 27 fuentes</strong> de leads con ROI calculado</li>
              <li>• <strong>Patrones identificados</strong> en performance mensual y por especialista</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}