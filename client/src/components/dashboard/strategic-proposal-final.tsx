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
  Database,
  AlertCircle,
  CheckCircle,
  Brain,
  BarChart3,
  Search,
  Zap,
  GitBranch
} from "lucide-react";

// Propuesta estratégica enfocada en pipelines de datos y automatización
export function StrategicProposalFinal() {
  
  // Situación actual identificada
  const currentSituation = {
    dataQuality: "77% completitud",
    processingTime: "2-3 días promedio",
    manualWork: "65% procesos manuales",
    missingTracking: "23% leads sin seguimiento",
    revenueDecline: "Agosto -15.4% vs promedio",
    efficiency: "Análisis consume 40% tiempo"
  };

  // Pipeline de datos propuesto
  const dataPipeline = [
    {
      stage: "Captura Automática",
      description: "Integración directa CRM con fuentes de leads",
      tools: ["Zapier/Make", "API integraciones", "Webhooks"],
      timeline: "15 días",
      impact: "Elimina 80% entrada manual"
    },
    {
      stage: "Estandarización",
      description: "Formato único para todos los leads",
      tools: ["Validaciones automáticas", "Campos obligatorios", "Taxonomías"],
      timeline: "20 días", 
      impact: "Reduce errores 90%"
    },
    {
      stage: "Enriquecimiento",
      description: "Scoring automático y clasificación",
      tools: ["Reglas de negocio", "Machine Learning básico", "APIs externas"],
      timeline: "30 días",
      impact: "Mejora calificación 45%"
    },
    {
      stage: "Análisis en Tiempo Real",
      description: "Dashboards automáticos y alertas",
      tools: ["BI automatizado", "Alertas inteligentes", "Reportes dinámicos"],
      timeline: "25 días",
      impact: "Decisiones 10x más rápidas"
    }
  ];

  // Propuestas a corto plazo (30 días)
  const shortTermProposals = [
    {
      priority: "Crítico",
      action: "Investigar Caída Agosto",
      description: "Análisis detallado de causas específicas de reducción 72.6% asistencia",
      resources: "1 analista + acceso datos históricos",
      deliverable: "Informe con causas raíz y plan corrección",
      cost: "$2,000",
      timeline: "7 días"
    },
    {
      priority: "Alto",
      action: "Pipeline Datos Básico",
      description: "Implementar captura estandarizada para todas las fuentes",
      resources: "1 desarrollador + herramientas integración",
      deliverable: "Sistema unificado de captura",
      cost: "$5,000",
      timeline: "20 días"
    },
    {
      priority: "Alto", 
      action: "Programa Referidos",
      description: "Sistema estructurado aprovechando ROI 875%",
      resources: "Marketing + CRM setup",
      deliverable: "Programa referidos automatizado",
      cost: "$3,000",
      timeline: "15 días"
    },
    {
      priority: "Medio",
      action: "Optimización Meta Ads vs Google",
      description: "Redistribuir presupuesto basado en conversión real",
      resources: "Manager marketing + datos históricos",
      deliverable: "Nueva estrategia distribución",
      cost: "$1,500",
      timeline: "10 días"
    }
  ];

  // Automatizaciones propuestas
  const automationProposals = [
    {
      area: "Captura de Leads",
      current: "Manual, múltiples formatos",
      proposed: "API unified + validación automática",
      benefit: "Reduce tiempo 85%, elimina errores"
    },
    {
      area: "Scoring de Calidad",
      current: "Evaluación manual post-consulta",
      proposed: "Algoritmo scoring en tiempo real",
      benefit: "Priorización automática, +30% conversión"
    },
    {
      area: "Seguimiento",
      current: "Excel manual, datos incompletos",
      proposed: "CRM automatizado + alertas inteligentes",
      benefit: "0% leads perdidos, seguimiento 100%"
    },
    {
      area: "Análisis y Reportes",
      current: "Reportes manuales semanales",
      proposed: "Dashboards tiempo real + alertas",
      benefit: "Decisiones inmediatas, ahorro 15h/semana"
    }
  ];

  // ROI esperado de automatización
  const automationROI = {
    investment: 25000,
    monthlySavings: 8500, // horas ahorradas + mejores decisiones
    revenueIncrease: 28000, // optimización fuentes + referidos
    paybackMonths: 2.1,
    yearlyROI: 438
  };

  // Plan implementación 90 días
  const implementationPlan = [
    {
      phase: "Días 1-30: Estabilización",
      focus: "Resolver problemas inmediatos",
      activities: [
        "Investigación caída Agosto + plan corrección",
        "Pipeline básico de captura estandarizada", 
        "Programa referidos estructurado",
        "Redistribución presupuesto Meta Ads/Google"
      ],
      investment: "$11,500",
      expectedROI: "Break-even mes 1"
    },
    {
      phase: "Días 31-60: Automatización",
      focus: "Implementar sistemas inteligentes",
      activities: [
        "Scoring automático de leads",
        "Integración CRM completa",
        "Alertas y seguimiento automático",
        "Dashboards tiempo real básicos"
      ],
      investment: "$8,500", 
      expectedROI: "+25% eficiencia"
    },
    {
      phase: "Días 61-90: Optimización",
      focus: "IA aplicada y mejora continua",
      activities: [
        "Machine learning básico para predicciones",
        "Optimización algoritmos scoring",
        "Análisis predictivo tendencias",
        "Sistema feedback continuo"
      ],
      investment: "$5,000",
      expectedROI: "+40% performance general"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Propuesta Estratégica: Automatización y Pipelines de Datos</h2>
        <p className="text-gray-600">Enfoque en sistematización, automatización inteligente y análisis predictivo</p>
      </div>

      {/* Diagnóstico Situación Actual */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Diagnóstico: Problemas en Gestión de Datos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
              <h4 className="font-semibold text-red-700">Calidad de Datos</h4>
              <p className="text-sm text-red-600">{currentSituation.dataQuality}</p>
              <p className="text-xs text-red-500">Impacta análisis y decisiones</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
              <h4 className="font-semibold text-orange-700">Eficiencia Operativa</h4>
              <p className="text-sm text-orange-600">{currentSituation.processingTime}</p>
              <p className="text-xs text-orange-500">Retrasa respuesta al mercado</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
              <h4 className="font-semibold text-yellow-700">Trabajo Manual</h4>
              <p className="text-sm text-yellow-600">{currentSituation.manualWork}</p>
              <p className="text-xs text-yellow-500">Recursos mal utilizados</p>
            </div>
          </div>
          
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-700 mb-2">Problema Principal Identificado:</h4>
            <p className="text-sm text-blue-600">
              Los datos entregados para análisis estaban incompletos y desorganizados, 
              ralentizando el proceso analítico y limitando la calidad de insights. 
              Necesitamos dedicar tiempo a proponer mejores estrategias, no a limpiar datos.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Pipeline de Datos Propuesto */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GitBranch className="h-5 w-5" />
            Pipeline de Datos Estandarizado Propuesto
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dataPipeline.map((stage, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {index + 1}
                    </div>
                    <h4 className="font-semibold">{stage.stage}</h4>
                  </div>
                  <Badge className="bg-green-100 text-green-800">{stage.timeline}</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{stage.description}</p>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Herramientas:</p>
                    <div className="flex gap-1">
                      {stage.tools.map((tool, i) => (
                        <Badge key={i} variant="outline" className="text-xs">{tool}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-green-600">{stage.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Propuestas a Corto Plazo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Plan de Acción Inmediato (30 días)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {shortTermProposals.map((proposal, index) => (
              <div key={index} className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-blue-700">{proposal.action}</h4>
                  <div className="flex gap-2">
                    <Badge variant={proposal.priority === "Crítico" ? "destructive" : "default"}>
                      {proposal.priority}
                    </Badge>
                    <Badge variant="outline">{proposal.timeline}</Badge>
                    <Badge className="bg-green-100 text-green-800">{proposal.cost}</Badge>
                  </div>
                </div>
                <p className="text-sm text-blue-600 mb-2">{proposal.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="font-medium">Recursos: </span>
                    <span className="text-blue-500">{proposal.resources}</span>
                  </div>
                  <div>
                    <span className="font-medium">Entregable: </span>
                    <span className="text-blue-500">{proposal.deliverable}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Automatizaciones Propuestas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Automatizaciones Inteligentes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {automationProposals.map((automation, index) => (
              <div key={index} className="bg-white border rounded-lg p-4">
                <h4 className="font-semibold mb-3">{automation.area}</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Situación Actual:</p>
                    <p className="text-sm text-red-600">{automation.current}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Propuesta:</p>
                    <p className="text-sm text-blue-600">{automation.proposed}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Beneficio:</p>
                    <p className="text-sm text-green-600 font-medium">{automation.benefit}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ROI de Automatización */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            ROI Esperado de la Automatización
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-4">Inversión y Retornos</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span className="text-sm">Inversión Total (90 días)</span>
                  <span className="font-medium">${automationROI.investment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                  <span className="text-sm">Ahorro Mensual Operativo</span>
                  <span className="font-medium text-blue-700">${automationROI.monthlySavings.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                  <span className="text-sm">Incremento Ingresos/Mes</span>
                  <span className="font-medium text-green-700">${automationROI.revenueIncrease.toLocaleString()}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Métricas de Éxito</h4>
              <div className="space-y-3">
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-sm text-yellow-700 mb-1">Tiempo de Retorno</p>
                  <p className="text-xl font-bold text-yellow-600">{automationROI.paybackMonths} meses</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-green-700 mb-1">ROI Anual</p>
                  <p className="text-xl font-bold text-green-600">{automationROI.yearlyROI}%</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Plan de Implementación */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Roadmap de Implementación 90 Días
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {implementationPlan.map((phase, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-semibold text-lg">{phase.phase}</h4>
                  <div className="flex gap-2">
                    <Badge className="bg-blue-100 text-blue-800">{phase.investment}</Badge>
                    <Badge className="bg-green-100 text-green-800">{phase.expectedROI}</Badge>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-3"><strong>Enfoque:</strong> {phase.focus}</p>
                <div>
                  <p className="text-sm font-medium mb-2">Actividades clave:</p>
                  <ul className="space-y-1">
                    {phase.activities.map((activity, i) => (
                      <li key={i} className="text-sm flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Capacidades IA Aplicadas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Capacidades de IA Aplicadas (Nivel Práctico)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-700 mb-3">Enfoque Pragmático de IA:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h5 className="font-medium text-blue-600 mb-2">Automatización Inteligente:</h5>
                <ul className="space-y-1 text-sm text-blue-600">
                  <li>• Reglas de negocio automatizadas</li>
                  <li>• Scoring basado en patrones históricos</li>
                  <li>• Alertas predictivas simples</li>
                  <li>• Clasificación automática de leads</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium text-blue-600 mb-2">Análisis Predictivo Básico:</h5>
                <ul className="space-y-1 text-sm text-blue-600">
                  <li>• Tendencias basadas en históricos</li>
                  <li>• Identificación patrones estacionales</li>
                  <li>• Predicción performance fuentes</li>
                  <li>• Optimización distribución recursos</li>
                </ul>
              </div>
            </div>
            <div className="mt-3 p-3 bg-blue-100 rounded">
              <p className="text-xs text-blue-700">
                <strong>Nota:</strong> Implementación gradual enfocada en resultados medibles y automatización de procesos existentes, 
                evitando sobrecomplicación tecnológica y priorizando ROI inmediato.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}