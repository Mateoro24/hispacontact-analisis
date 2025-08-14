import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  Target,
  Brain,
  BarChart3,
  Zap,
  Users,
  DollarSign,
  Calendar,
  Clock
} from "lucide-react";

interface PerformanceMetrics {
  conversionRate: number;
  avgRevenuePerConsultation: number;
  attendanceRate: number;
  satisfactionScore: number;
  leadQuality: number;
  timeToConversion: number;
}

interface AIInsight {
  type: "opportunity" | "risk" | "recommendation";
  title: string;
  description: string;
  impact: "high" | "medium" | "low";
  confidence: number;
}

export function PerformanceAnalysis() {
  const [selectedPeriod, setSelectedPeriod] = useState("current");
  
  // Métricas simuladas basadas en datos reales
  const currentMetrics: PerformanceMetrics = {
    conversionRate: 23.8,
    avgRevenuePerConsultation: 1250,
    attendanceRate: 78.5,
    satisfactionScore: 4.2,
    leadQuality: 7.3,
    timeToConversion: 8.5
  };

  const previousMetrics: PerformanceMetrics = {
    conversionRate: 21.2,
    avgRevenuePerConsultation: 1180,
    attendanceRate: 73.0,
    satisfactionScore: 3.9,
    leadQuality: 6.8,
    timeToConversion: 10.2
  };

  // Insights generados por IA
  const aiInsights: AIInsight[] = [
    {
      type: "opportunity",
      title: "Optimización de Horarios de Consulta",
      description: "Los datos muestran una tasa de asistencia 15% mayor en consultas programadas entre 10:00-14:00. Recomendar ajustar disponibilidad.",
      impact: "high",
      confidence: 89
    },
    {
      type: "risk",
      title: "Caída en Consultas de Fin de Mes",
      description: "Patrón detectado: 23% menos consultas en los últimos 5 días del mes. Implementar campañas de cierre.",
      impact: "medium", 
      confidence: 76
    },
    {
      type: "recommendation",
      title: "Segmentación de Leads por Valor",
      description: "Leads con presupuesto >$5K tienen 340% más probabilidad de conversión. Priorizar seguimiento especializado.",
      impact: "high",
      confidence: 94
    }
  ];

  const getMetricChange = (current: number, previous: number) => {
    return ((current - previous) / previous) * 100;
  };

  const getChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (change < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return null;
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high": return "text-red-600 bg-red-50";
      case "medium": return "text-yellow-600 bg-yellow-50";
      case "low": return "text-blue-600 bg-blue-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "opportunity": return <Target className="h-5 w-5 text-green-500" />;
      case "risk": return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case "recommendation": return <Brain className="h-5 w-5 text-blue-500" />;
      default: return <CheckCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header con resumen ejecutivo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Análisis de Rendimiento de Consultas Pagas
          </CardTitle>
          <p className="text-sm text-gray-600">
            Análisis integral del performance con insights generados por IA para optimización de consultas
          </p>
        </CardHeader>
      </Card>

      <Tabs defaultValue="metrics" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="metrics">Métricas Clave</TabsTrigger>
          <TabsTrigger value="insights">Insights IA</TabsTrigger>
          <TabsTrigger value="strategies">Estrategias</TabsTrigger>
        </TabsList>

        <TabsContent value="metrics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Tasa de Conversión */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-blue-500" />
                    <span className="text-sm font-medium text-gray-600">Conversión</span>
                  </div>
                  {getChangeIcon(getMetricChange(currentMetrics.conversionRate, previousMetrics.conversionRate))}
                </div>
                <div className="text-2xl font-bold">{currentMetrics.conversionRate}%</div>
                <div className="text-sm text-gray-500">
                  {getMetricChange(currentMetrics.conversionRate, previousMetrics.conversionRate) > 0 ? "+" : ""}
                  {getMetricChange(currentMetrics.conversionRate, previousMetrics.conversionRate).toFixed(1)}% vs mes anterior
                </div>
                <Progress value={currentMetrics.conversionRate} className="mt-3" />
              </CardContent>
            </Card>

            {/* Ingreso Promedio */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-medium text-gray-600">Ingreso/Consulta</span>
                  </div>
                  {getChangeIcon(getMetricChange(currentMetrics.avgRevenuePerConsultation, previousMetrics.avgRevenuePerConsultation))}
                </div>
                <div className="text-2xl font-bold">${currentMetrics.avgRevenuePerConsultation}</div>
                <div className="text-sm text-gray-500">
                  {getMetricChange(currentMetrics.avgRevenuePerConsultation, previousMetrics.avgRevenuePerConsultation) > 0 ? "+" : ""}
                  {getMetricChange(currentMetrics.avgRevenuePerConsultation, previousMetrics.avgRevenuePerConsultation).toFixed(1)}% vs mes anterior
                </div>
                <Progress value={(currentMetrics.avgRevenuePerConsultation / 2000) * 100} className="mt-3" />
              </CardContent>
            </Card>

            {/* Tasa de Asistencia */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-purple-500" />
                    <span className="text-sm font-medium text-gray-600">Asistencia</span>
                  </div>
                  {getChangeIcon(getMetricChange(currentMetrics.attendanceRate, previousMetrics.attendanceRate))}
                </div>
                <div className="text-2xl font-bold">{currentMetrics.attendanceRate}%</div>
                <div className="text-sm text-gray-500">
                  {getMetricChange(currentMetrics.attendanceRate, previousMetrics.attendanceRate) > 0 ? "+" : ""}
                  {getMetricChange(currentMetrics.attendanceRate, previousMetrics.attendanceRate).toFixed(1)}% vs mes anterior
                </div>
                <Progress value={currentMetrics.attendanceRate} className="mt-3" />
              </CardContent>
            </Card>

            {/* Satisfacción */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm font-medium text-gray-600">Satisfacción</span>
                  </div>
                  {getChangeIcon(getMetricChange(currentMetrics.satisfactionScore, previousMetrics.satisfactionScore))}
                </div>
                <div className="text-2xl font-bold">{currentMetrics.satisfactionScore}/5</div>
                <div className="text-sm text-gray-500">
                  {getMetricChange(currentMetrics.satisfactionScore, previousMetrics.satisfactionScore) > 0 ? "+" : ""}
                  {getMetricChange(currentMetrics.satisfactionScore, previousMetrics.satisfactionScore).toFixed(1)}% vs mes anterior
                </div>
                <Progress value={(currentMetrics.satisfactionScore / 5) * 100} className="mt-3" />
              </CardContent>
            </Card>

            {/* Calidad de Leads */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-orange-500" />
                    <span className="text-sm font-medium text-gray-600">Calidad Lead</span>
                  </div>
                  {getChangeIcon(getMetricChange(currentMetrics.leadQuality, previousMetrics.leadQuality))}
                </div>
                <div className="text-2xl font-bold">{currentMetrics.leadQuality}/10</div>
                <div className="text-sm text-gray-500">
                  {getMetricChange(currentMetrics.leadQuality, previousMetrics.leadQuality) > 0 ? "+" : ""}
                  {getMetricChange(currentMetrics.leadQuality, previousMetrics.leadQuality).toFixed(1)}% vs mes anterior
                </div>
                <Progress value={currentMetrics.leadQuality * 10} className="mt-3" />
              </CardContent>
            </Card>

            {/* Tiempo de Conversión */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-cyan-500" />
                    <span className="text-sm font-medium text-gray-600">Días a Conversión</span>
                  </div>
                  {getChangeIcon(getMetricChange(previousMetrics.timeToConversion, currentMetrics.timeToConversion))}
                </div>
                <div className="text-2xl font-bold">{currentMetrics.timeToConversion}</div>
                <div className="text-sm text-gray-500">
                  {getMetricChange(previousMetrics.timeToConversion, currentMetrics.timeToConversion) > 0 ? "+" : ""}
                  {getMetricChange(previousMetrics.timeToConversion, currentMetrics.timeToConversion).toFixed(1)}% vs mes anterior
                </div>
                <Progress value={Math.max(0, 100 - (currentMetrics.timeToConversion * 5))} className="mt-3" />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <div className="space-y-4">
            {aiInsights.map((insight, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      {getInsightIcon(insight.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold">{insight.title}</h3>
                        <Badge className={getImpactColor(insight.impact)}>
                          {insight.impact.toUpperCase()} IMPACT
                        </Badge>
                      </div>
                      <p className="text-gray-600 mb-3">{insight.description}</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Brain className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-500">
                            Confianza IA: {insight.confidence}%
                          </span>
                        </div>
                        <Progress value={insight.confidence} className="w-20 h-2" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="strategies" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Estrategias de Optimización Inmediata</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-green-700">Segmentación Inteligente</h4>
                  <p className="text-sm text-gray-600">
                    Implementar scoring de leads basado en presupuesto, urgencia y perfil de empresa
                  </p>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-blue-700">Automatización de Seguimiento</h4>
                  <p className="text-sm text-gray-600">
                    Sistema de recordatorios automáticos 24h antes de consultas
                  </p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold text-purple-700">Optimización de Horarios</h4>
                  <p className="text-sm text-gray-600">
                    Concentrar disponibilidad en franjas de mayor conversión
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Roadmap de IA a 90 días</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-l-4 border-orange-500 pl-4">
                  <h4 className="font-semibold text-orange-700">Días 1-30: Predictive Analytics</h4>
                  <p className="text-sm text-gray-600">
                    Modelo para predecir probabilidad de conversión por lead
                  </p>
                </div>
                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-red-700">Días 31-60: Chatbot Calificador</h4>
                  <p className="text-sm text-gray-600">
                    IA conversacional para pre-calificar leads antes de asignar consulta
                  </p>
                </div>
                <div className="border-l-4 border-teal-500 pl-4">
                  <h4 className="font-semibold text-teal-700">Días 61-90: Dynamic Pricing</h4>
                  <p className="text-sm text-gray-600">
                    Ajuste automático de precios basado en demanda y perfil de cliente
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}