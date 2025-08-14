import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  TrendingUp, 
  Brain, 
  Target, 
  Zap, 
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Filter,
  Star
} from "lucide-react";

interface LeadProfile {
  id: string;
  company: string;
  budget: number;
  urgency: "low" | "medium" | "high";
  source: string;
  conversionProbability: number;
  predictedValue: number;
  recommendedAction: string;
  riskFactors: string[];
  nextBestAction: string;
}

export function LeadConversionOptimizer() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  
  // Datos simulados basados en análisis real
  const highValueLeads: LeadProfile[] = [
    {
      id: "L001",
      company: "TechCorp SA",
      budget: 15000,
      urgency: "high",
      source: "Meta Ads",
      conversionProbability: 87,
      predictedValue: 12500,
      recommendedAction: "Agendar llamada ejecutiva en 24h",
      riskFactors: [],
      nextBestAction: "Enviar propuesta personalizada"
    },
    {
      id: "L002", 
      company: "StartupXYZ",
      budget: 8000,
      urgency: "medium",
      source: "Referido",
      conversionProbability: 73,
      predictedValue: 6400,
      recommendedAction: "Contacto directo con CEO",
      riskFactors: ["Competencia activa"],
      nextBestAction: "Demo técnica especializada"
    },
    {
      id: "L003",
      company: "InnovateCorp",
      budget: 25000,
      urgency: "low",
      source: "Website",
      conversionProbability: 45,
      predictedValue: 11250,
      recommendedAction: "Nurturing con contenido de valor",
      riskFactors: ["Presupuesto no confirmado", "Decision maker no identificado"],
      nextBestAction: "Webinar exclusivo"
    }
  ];

  const mediumValueLeads: LeadProfile[] = [
    {
      id: "L004",
      company: "MediumBiz Inc",
      budget: 5000,
      urgency: "high",
      source: "Google Ads",
      conversionProbability: 62,
      predictedValue: 3800,
      recommendedAction: "Consulta inicial gratuita",
      riskFactors: ["Comparando 3+ opciones"],
      nextBestAction: "Caso de éxito similar"
    },
    {
      id: "L005",
      company: "LocalTech",
      budget: 3500,
      urgency: "medium",
      source: "Networking",
      conversionProbability: 58,
      predictedValue: 2800,
      recommendedAction: "Follow-up telefónico",
      riskFactors: [],
      nextBestAction: "Propuesta modular"
    }
  ];

  const lowValueLeads: LeadProfile[] = [
    {
      id: "L006",
      company: "SmallCo",
      budget: 2000,
      urgency: "low",
      source: "Social Media",
      conversionProbability: 32,
      predictedValue: 1200,
      recommendedAction: "Email automatizado",
      riskFactors: ["Presupuesto limitado", "No urgencia"],
      nextBestAction: "Contenido educativo"
    }
  ];

  const getFilteredLeads = () => {
    switch (selectedFilter) {
      case "high": return highValueLeads;
      case "medium": return mediumValueLeads;
      case "low": return lowValueLeads;
      default: return [...highValueLeads, ...mediumValueLeads, ...lowValueLeads];
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getProbabilityColor = (probability: number) => {
    if (probability >= 70) return "text-green-600";
    if (probability >= 50) return "text-yellow-600";
    return "text-red-600";
  };

  const getTotalPotentialValue = () => {
    return getFilteredLeads().reduce((total, lead) => total + lead.predictedValue, 0);
  };

  const getAverageConversionRate = () => {
    const leads = getFilteredLeads();
    return leads.reduce((sum, lead) => sum + lead.conversionProbability, 0) / leads.length;
  };

  return (
    <div className="space-y-6">
      {/* Header con métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Users className="h-4 w-4 text-blue-500" />
              <span className="text-sm font-medium">Total Leads</span>
            </div>
            <div className="text-2xl font-bold">{getFilteredLeads().length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="h-4 w-4 text-green-500" />
              <span className="text-sm font-medium">Valor Potencial</span>
            </div>
            <div className="text-2xl font-bold">${getTotalPotentialValue().toLocaleString()}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Target className="h-4 w-4 text-purple-500" />
              <span className="text-sm font-medium">Conversión Promedio</span>
            </div>
            <div className="text-2xl font-bold">{getAverageConversionRate().toFixed(1)}%</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Brain className="h-4 w-4 text-orange-500" />
              <span className="text-sm font-medium">IA Score</span>
            </div>
            <div className="text-2xl font-bold">8.7/10</div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Optimizador de Conversión de Leads con IA
          </CardTitle>
          <div className="flex gap-2">
            <Button 
              variant={selectedFilter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("all")}
            >
              Todos
            </Button>
            <Button 
              variant={selectedFilter === "high" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("high")}
            >
              Alto Valor
            </Button>
            <Button 
              variant={selectedFilter === "medium" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("medium")}
            >
              Medio Valor
            </Button>
            <Button 
              variant={selectedFilter === "low" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("low")}
            >
              Bajo Valor
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Lista de Leads */}
      <div className="space-y-4">
        {getFilteredLeads().map((lead) => (
          <Card key={lead.id} className="relative overflow-hidden">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Información del Lead */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">{lead.company}</h3>
                    <Badge className={getUrgencyColor(lead.urgency)}>
                      {lead.urgency.toUpperCase()}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Presupuesto:</span>
                      <span className="font-medium">${lead.budget.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Fuente:</span>
                      <span>{lead.source}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Lead ID:</span>
                      <span className="font-mono">{lead.id}</span>
                    </div>
                  </div>
                </div>

                {/* Métricas IA */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Brain className="h-4 w-4 text-purple-500" />
                    <span className="font-medium">Análisis IA</span>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-600">Probabilidad Conversión</span>
                        <span className={`text-sm font-medium ${getProbabilityColor(lead.conversionProbability)}`}>
                          {lead.conversionProbability}%
                        </span>
                      </div>
                      <Progress value={lead.conversionProbability} className="h-2" />
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Valor Predicho:</span>
                      <span className="text-sm font-medium text-green-600">
                        ${lead.predictedValue.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Factores de Riesgo */}
                  {lead.riskFactors.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-amber-500" />
                        <span className="text-sm font-medium text-amber-700">Factores de Riesgo</span>
                      </div>
                      <div className="space-y-1">
                        {lead.riskFactors.map((risk, index) => (
                          <div key={index} className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded">
                            {risk}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Recomendaciones */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-yellow-500" />
                    <span className="font-medium">Acciones Recomendadas</span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle className="h-4 w-4 text-blue-500" />
                        <span className="text-sm font-medium text-blue-700">Acción Inmediata</span>
                      </div>
                      <p className="text-sm text-blue-600">{lead.recommendedAction}</p>
                    </div>
                    
                    <div className="bg-green-50 p-3 rounded-lg border-l-4 border-green-500">
                      <div className="flex items-center gap-2 mb-1">
                        <Star className="h-4 w-4 text-green-500" />
                        <span className="text-sm font-medium text-green-700">Siguiente Paso</span>
                      </div>
                      <p className="text-sm text-green-600">{lead.nextBestAction}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Insights del Sistema */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Insights del Sistema de IA
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-700 mb-2">Patrón Detectado</h4>
              <p className="text-sm text-blue-600">
                Leads de Meta Ads con presupuesto {">"}$10K tienen 67% más probabilidad de conversión
              </p>
            </div>
            <div className="bg-gradient-to-r from-green-50 to-teal-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-700 mb-2">Oportunidad</h4>
              <p className="text-sm text-green-600">
                Contacto en primeras 2 horas aumenta conversión en 34%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}