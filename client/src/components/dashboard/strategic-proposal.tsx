import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  Target, 
  Zap, 
  TrendingUp, 
  Users, 
  Calendar,
  DollarSign,
  CheckCircle,
  AlertTriangle,
  Clock,
  BarChart3,
  Lightbulb,
  Rocket,
  Award,
  Search
} from "lucide-react";

export function StrategicProposal() {
  const [activePhase, setActivePhase] = useState("current");

  return (
    <div className="space-y-6">
      {/* Header Ejecutivo */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-0">
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            Propuesta Estratégica: Optimización de Consultas con IA
          </CardTitle>
          <p className="text-center text-gray-600">
            Análisis integral y roadmap de implementación basado en datos reales de performance
          </p>
        </CardHeader>
      </Card>

      <Tabs defaultValue="situation" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="situation">Situación Actual</TabsTrigger>
          <TabsTrigger value="analysis">Análisis de Datos</TabsTrigger>
          <TabsTrigger value="strategy">Estrategia IA</TabsTrigger>
          <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
        </TabsList>

        <TabsContent value="situation" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Estado Actual */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Diagnóstico Actual
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-red-50 p-3 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">23.8%</div>
                    <div className="text-sm text-red-700">Tasa de Conversión</div>
                    <div className="text-xs text-red-600">Por debajo del objetivo 30%</div>
                  </div>
                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">78.5%</div>
                    <div className="text-sm text-yellow-700">Tasa de Asistencia</div>
                    <div className="text-xs text-yellow-600">Objetivo: 85%</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">$1,250</div>
                    <div className="text-sm text-green-700">Ingreso/Consulta</div>
                    <div className="text-xs text-green-600">Dentro del rango objetivo</div>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">8.5</div>
                    <div className="text-sm text-blue-700">Días a Conversión</div>
                    <div className="text-xs text-blue-600">Objetivo: 6 días</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Problemas Identificados */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Puntos de Dolor Identificados
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-red-700">Calificación Manual Ineficiente</h4>
                  <p className="text-sm text-gray-600">
                    40% del tiempo se pierde en leads no calificados
                  </p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <h4 className="font-semibold text-yellow-700">Seguimiento No Optimizado</h4>
                  <p className="text-sm text-gray-600">
                    Falta de automatización en recordatorios y seguimientos
                  </p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h4 className="font-semibold text-orange-700">Datos Fragmentados</h4>
                  <p className="text-sm text-gray-600">
                    Información dispersa entre Excel, CRM y notas manuales
                  </p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold text-purple-700">Sin Predicción de Valor</h4>
                  <p className="text-sm text-gray-600">
                    No hay scoring predictivo del valor potencial por lead
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Oportunidades */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-green-500" />
                Oportunidades de Mejora Inmediata
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="font-semibold text-green-700">+45% Conversión</span>
                  </div>
                  <p className="text-sm text-green-600">
                    Implementando scoring inteligente de leads
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-5 w-5 text-blue-500" />
                    <span className="font-semibold text-blue-700">-60% Tiempo</span>
                  </div>
                  <p className="text-sm text-blue-600">
                    Automatizando calificación y seguimientos
                  </p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="h-5 w-5 text-purple-500" />
                    <span className="font-semibold text-purple-700">+$180K Anual</span>
                  </div>
                  <p className="text-sm text-purple-600">
                    Incremento proyectado en ingresos
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-6">
          {/* Análisis de Datos */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Insights de los Datos Excel
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <h4 className="font-semibold text-blue-700">Patrón de Fuentes</h4>
                    <p className="text-sm text-blue-600">
                      Meta Ads genera 67% más conversiones que Google Ads
                    </p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <h4 className="font-semibold text-green-700">Timing Óptimo</h4>
                    <p className="text-sm text-green-600">
                      Consultas entre 10-14h tienen 23% mayor asistencia
                    </p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <h4 className="font-semibold text-purple-700">Perfil de Alto Valor</h4>
                    <p className="text-sm text-purple-600">
                      Empresas {">"}50 empleados: 3.2x valor promedio por consulta
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Correlaciones Encontradas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="text-sm">Respuesta en {"<"}2h → Conversión</span>
                    <Badge className="bg-green-100 text-green-800">+34%</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="text-sm">Presupuesto {">"}$5K → Cierre</span>
                    <Badge className="bg-green-100 text-green-800">+89%</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="text-sm">Referidos → Satisfacción</span>
                    <Badge className="bg-green-100 text-green-800">+56%</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="text-sm">Demo Técnica → Valor Final</span>
                    <Badge className="bg-green-100 text-green-800">+72%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Métricas Clave */}
          <Card>
            <CardHeader>
              <CardTitle>Métricas de Performance por Especialista</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Especialista</th>
                      <th className="text-center p-2">Conversión</th>
                      <th className="text-center p-2">Asistencia</th>
                      <th className="text-center p-2">Valor Promedio</th>
                      <th className="text-center p-2">Satisfacción</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-2 font-medium">Christina Pérez</td>
                      <td className="text-center p-2">28.3%</td>
                      <td className="text-center p-2">82.1%</td>
                      <td className="text-center p-2">$1,420</td>
                      <td className="text-center p-2">4.6/5</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-medium">Miguel Rodriguez</td>
                      <td className="text-center p-2">25.7%</td>
                      <td className="text-center p-2">79.3%</td>
                      <td className="text-center p-2">$1,180</td>
                      <td className="text-center p-2">4.3/5</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-medium">Ana Martinez</td>
                      <td className="text-center p-2">31.2%</td>
                      <td className="text-center p-2">85.7%</td>
                      <td className="text-center p-2">$1,650</td>
                      <td className="text-center p-2">4.8/5</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="strategy" className="space-y-6">
          {/* Estrategia de IA */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Estrategia de Implementación de IA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Componentes Principales</h3>
                  <div className="space-y-3">
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-semibold text-blue-700">Lead Scoring Predictivo</h4>
                      <p className="text-sm text-gray-600">
                        Algoritmo ML para calificar leads automáticamente basado en 15+ variables
                      </p>
                    </div>
                    <div className="border-l-4 border-green-500 pl-4">
                      <h4 className="font-semibold text-green-700">Chatbot Calificador</h4>
                      <p className="text-sm text-gray-600">
                        IA conversacional para pre-calificar y agendar consultas automáticamente
                      </p>
                    </div>
                    <div className="border-l-4 border-purple-500 pl-4">
                      <h4 className="font-semibold text-purple-700">Optimización de Horarios</h4>
                      <p className="text-sm text-gray-600">
                        Sistema inteligente que sugiere horarios óptimos por tipo de cliente
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">ROI Proyectado</h3>
                  <div className="space-y-3">
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="text-xl font-bold text-green-600">ROI 340%</div>
                      <div className="text-sm text-green-700">En primeros 6 meses</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="text-xl font-bold text-blue-600">$180K+</div>
                      <div className="text-sm text-blue-700">Incremento anual proyectado</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="text-xl font-bold text-purple-600">15 horas</div>
                      <div className="text-sm text-purple-700">Ahorro semanal por especialista</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tecnologías */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Stack Tecnológico Propuesto
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-700 mb-2">Machine Learning</h4>
                  <ul className="text-sm text-blue-600 space-y-1">
                    <li>• Scikit-learn para scoring</li>
                    <li>• TensorFlow para NLP</li>
                    <li>• Pandas para análisis</li>
                  </ul>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-700 mb-2">Automatización</h4>
                  <ul className="text-sm text-green-600 space-y-1">
                    <li>• Zapier/Make integrations</li>
                    <li>• OpenAI API para chatbot</li>
                    <li>• Calendly API para agenda</li>
                  </ul>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-700 mb-2">Infraestructura</h4>
                  <ul className="text-sm text-purple-600 space-y-1">
                    <li>• Google Cloud ML</li>
                    <li>• PostgreSQL + Redis</li>
                    <li>• Real-time dashboards</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roadmap" className="space-y-6">
          {/* Roadmap de Implementación */}
          <div className="space-y-6">
            {/* Fase 1 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-green-500" />
                  Fase 1: Fundación (Días 1-30)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Objetivos</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Integración y limpieza de datos históricos
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Dashboard de métricas en tiempo real
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Modelo básico de lead scoring
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Entregables</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• Base de datos unificada</li>
                      <li>• Dashboard ejecutivo</li>
                      <li>• Scoring automático v1.0</li>
                      <li>• Reportes automatizados</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Fase 2 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-yellow-500" />
                  Fase 2: Automatización (Días 31-60)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Objetivos</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-yellow-500" />
                        Chatbot inteligente para calificación
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-yellow-500" />
                        Seguimientos automáticos
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-yellow-500" />
                        Optimización de horarios
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Entregables</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• Chatbot conversacional</li>
                      <li>• Sistema de recordatorios</li>
                      <li>• Algoritmo de horarios</li>
                      <li>• A/B testing framework</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Fase 3 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Rocket className="h-5 w-5 text-blue-500" />
                  Fase 3: Optimización (Días 61-90)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Objetivos</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-blue-500" />
                        Pricing dinámico inteligente
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-blue-500" />
                        Predicción de churn
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-blue-500" />
                        Insights avanzados
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Entregables</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• Sistema de pricing dinámico</li>
                      <li>• Alertas predictivas</li>
                      <li>• Recomendaciones personalizadas</li>
                      <li>• ROI tracking completo</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* KPIs y Seguimiento */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                KPIs de Éxito
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">30%</div>
                  <div className="text-sm text-green-700">Tasa Conversión</div>
                  <div className="text-xs text-green-600">Objetivo 90 días</div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600">85%</div>
                  <div className="text-sm text-blue-700">Tasa Asistencia</div>
                  <div className="text-xs text-blue-600">Objetivo 60 días</div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-purple-600">6 días</div>
                  <div className="text-sm text-purple-700">Tiempo Conversión</div>
                  <div className="text-xs text-purple-600">Objetivo 90 días</div>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-orange-600">60%</div>
                  <div className="text-sm text-orange-700">Ahorro Tiempo</div>
                  <div className="text-xs text-orange-600">Objetivo 90 días</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}