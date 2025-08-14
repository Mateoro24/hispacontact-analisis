import { useState, useEffect } from "react";
import { Target, TrendingUp, DollarSign, Users, Phone, Calendar, CheckCircle, XCircle, AlertTriangle, ArrowUpDown, HelpCircle } from "lucide-react";
import { MetricCard } from "./metric-card";

interface LeadData {
  Source: string;
  Month: string;
  "Total leads": number;
  "Qualified Leads": number;
  "% Qualified": number;
  Consults: number;
  "% Consults": number;
  "Show Up": number;
  "No Show Up": number;
  "Good fit - Not Hired": number;
  "% Show Up": number;
  "New Matters": number;
  "% NM": number;
  "Down Payment": number;
  Revenue: number;
  ROI: number;
  Costs: number;
}

interface LeadsSummary {
  totalSources: number;
  totalLeads: number;
  totalQualifiedLeads: number;
  totalConsults: number;
  totalRevenue: number;
  totalCosts: number;
  overallROI: number;
  avgConversionRate: number;
  avgShowUpRate: number;
}

interface SourceBreakdown {
  [sourceName: string]: {
    "Total leads": number;
    "Qualified Leads": number;
    Consults: number;
    "New Matters": number;
    Revenue: number;
    Costs: number;
    ROI: number;
  };
}

interface LeadsDataStructure {
  rawData: LeadData[];
  summary: LeadsSummary;
  sourceBreakdown: SourceBreakdown;
  monthlyTrends: any[];
}

export function SourceLeadsView() {
  const [leadsData, setLeadsData] = useState<LeadsDataStructure | null>(null);
  const [selectedSource, setSelectedSource] = useState<string>("todos");
  const [selectedPeriod, setSelectedPeriod] = useState<string>("todos");
  const [showROI, setShowROI] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>("leads");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLeadsData = async () => {
      try {
        const response = await fetch('/leads_data.json');
        const data: LeadsDataStructure = await response.json();
        setLeadsData(data);
      } catch (error) {
        console.error('Error loading leads data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadLeadsData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!leadsData) {
    return (
      <div className="text-center py-8">
        <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
        <p className="text-gray-600">No se pudieron cargar los datos de leads.</p>
      </div>
    );
  }

  // Apply filters to get filtered data
  const filteredData = leadsData.rawData.filter(item => {
    const sourceMatch = selectedSource === "todos" || item.Source === selectedSource;
    const periodMatch = selectedPeriod === "todos" || 
      (selectedPeriod.includes("enero") && item.Month === "January") ||
      (selectedPeriod.includes("febrero") && item.Month === "February") ||
      (selectedPeriod.includes("marzo") && item.Month === "March") ||
      (selectedPeriod.includes("abril") && item.Month === "April") ||
      (selectedPeriod.includes("mayo") && item.Month === "May") ||
      (selectedPeriod.includes("junio") && item.Month === "June") ||
      (selectedPeriod.includes("julio") && item.Month === "July") ||
      (selectedPeriod.includes("agosto") && item.Month === "August");
    
    return sourceMatch && periodMatch;
  });

  // Calculate filtered summary
  const filteredSummary = {
    totalSources: new Set(filteredData.map(item => item.Source)).size,
    totalLeads: filteredData.reduce((sum, item) => sum + item["Total leads"], 0),
    totalQualifiedLeads: filteredData.reduce((sum, item) => sum + item["Qualified Leads"], 0),
    totalConsults: filteredData.reduce((sum, item) => sum + item.Consults, 0),
    totalRevenue: filteredData.reduce((sum, item) => sum + item.Revenue, 0),
    totalCosts: filteredData.reduce((sum, item) => sum + item.Costs, 0),
    overallROI: 0, // Will calculate below
    avgConversionRate: 0, // Will calculate below
    avgShowUpRate: 0 // Will calculate below
  };

  // Calculate derived metrics
  filteredSummary.overallROI = filteredSummary.totalCosts > 0 
    ? ((filteredSummary.totalRevenue - filteredSummary.totalCosts) / filteredSummary.totalCosts) * 100 
    : 0;
  filteredSummary.avgConversionRate = filteredSummary.totalLeads > 0 
    ? (filteredSummary.totalConsults / filteredSummary.totalLeads) * 100 
    : 0;
  filteredSummary.avgShowUpRate = filteredData.length > 0 
    ? filteredData.reduce((sum, item) => sum + item["% Show Up"], 0) / filteredData.length 
    : 0;

  // Calculate filtered source breakdown
  const filteredSourceBreakdown: SourceBreakdown = {};
  filteredData.forEach(item => {
    if (!filteredSourceBreakdown[item.Source]) {
      filteredSourceBreakdown[item.Source] = {
        "Total leads": 0,
        "Qualified Leads": 0,
        "Consults": 0,
        "New Matters": 0,
        "Revenue": 0,
        "Costs": 0,
        "ROI": 0
      };
    }
    
    const source = filteredSourceBreakdown[item.Source];
    source["Total leads"] += item["Total leads"];
    source["Qualified Leads"] += item["Qualified Leads"];
    source["Consults"] += item.Consults;
    source["New Matters"] += item["New Matters"];
    source["Revenue"] += item.Revenue;
    source["Costs"] += item.Costs;
    source["ROI"] = source.Costs > 0 ? ((source.Revenue - source.Costs) / source.Costs) * 100 : 0;
  });

  // Calculate key ROI metrics using filtered data
  const leadToConsultRate = (filteredSummary.totalConsults / filteredSummary.totalLeads) * 100;
  const costPerLead = filteredSummary.totalCosts / filteredSummary.totalLeads;
  const revenuePerLead = filteredSummary.totalRevenue / filteredSummary.totalLeads;
  const netProfit = filteredSummary.totalRevenue - filteredSummary.totalCosts;

  // Get top performing sources using filtered data
  const topSources = Object.entries(filteredSourceBreakdown)
    .map(([name, data]) => ({
      name,
      roi: data.ROI,
      revenue: data.Revenue,
      leads: data["Total leads"],
      conversion: (data["New Matters"] / Math.max(data.Consults, 1)) * 100
    }))
    .sort((a, b) => b.roi - a.roi)
    .slice(0, 5);

  // Use filtered summary for display
  const summary = filteredSummary;
  const sourceBreakdown = filteredSourceBreakdown;
  
  // Keep original source breakdown for dropdown options
  const allSources = leadsData.sourceBreakdown;

  return (
    <div className="space-y-6" data-testid="source-leads-view">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Target className="h-6 w-6" />
          <h2 className="text-2xl font-bold">Source Leads & ROI Analysis</h2>
        </div>
        <p className="text-purple-100">
          Análisis completo de fuentes de leads, conversión y retorno de inversión
        </p>
      </div>

      {/* Filter Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex flex-wrap gap-4 items-center">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fuente de Leads
            </label>
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              data-testid="select-source"
            >
              <option value="todos">Todas las fuentes ({Object.keys(allSources).length})</option>
              {Object.keys(allSources).map((source) => (
                <option key={source} value={source}>
                  {source}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Período
            </label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              data-testid="select-period"
            >
              <option value="todos">Todos los meses</option>
              <option value="enero-2025">Enero 2025</option>
              <option value="febrero-2025">Febrero 2025</option>
              <option value="marzo-2025">Marzo 2025</option>
              <option value="abril-2025">Abril 2025</option>
              <option value="mayo-2025">Mayo 2025</option>
              <option value="junio-2025">Junio 2025</option>
              <option value="julio-2025">Julio 2025</option>
              <option value="agosto-2025">Agosto 2025</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ordenar por
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              data-testid="select-sort"
            >
              <option value="leads">Total de Leads</option>
              <option value="qualified">Leads Calificados</option>
              <option value="consultations">Consultas</option>
              <option value="revenue">Ingresos</option>
              <option value="conversion">Tasa de Conversión</option>
              <option value="alphabetical">Orden Alfabético</option>
              {showROI && <option value="roi">ROI</option>}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Orden
            </label>
            <button
              onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent hover:bg-gray-50"
              data-testid="button-sort-order"
            >
              <ArrowUpDown className="h-4 w-4" />
              {sortOrder === "desc" ? "Mayor a menor" : "Menor a mayor"}
            </button>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mostrar ROI
            </label>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="show-roi"
                checked={showROI}
                onChange={(e) => setShowROI(e.target.checked)}
                className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                data-testid="checkbox-show-roi"
              />
              <label htmlFor="show-roi" className="ml-2 text-sm text-gray-700">
                Incluir análisis ROI
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {showROI && (
          <>
            <div className="relative">
              <MetricCard
                title="ROI General"
                value={`${summary.overallROI.toFixed(1)}%`}
                subtitle="Retorno de inversión total"
                change={summary.overallROI > 0 ? `+${Math.abs(summary.overallROI).toFixed(1)}%` : `-${Math.abs(summary.overallROI).toFixed(1)}%`}
                changeType={summary.overallROI > 0 ? "positive" : "negative"}
                colorClass="bg-purple-100 text-purple-600"
                changeClass={summary.overallROI > 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                icon={TrendingUp}
              />
              <div className="absolute top-2 right-2 group relative">
                <button className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                  <HelpCircle className="h-4 w-4" />
                </button>
                <div className="absolute right-0 top-8 w-80 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="font-semibold mb-1">ROI (Retorno de Inversión)</div>
                  <div className="mb-2">Mide cuánto dinero ganamos por cada dólar invertido.</div>
                  <div className="text-xs text-gray-300">
                    <strong>Cálculo:</strong> (Ingresos - Costos) ÷ Costos × 100<br/>
                    <strong>Ejemplo:</strong> ROI de 200% = por cada $1 invertido, ganamos $2 adicionales
                  </div>
                  <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 rotate-45"></div>
                </div>
              </div>
            </div>
            <div className="relative">
              <MetricCard
                title="Ganancia Neta"
                value={`$${netProfit.toLocaleString()}`}
                subtitle="Ingresos - Costos"
                change={netProfit > 0 ? `+${(netProfit / summary.totalCosts * 100).toFixed(1)}%` : `-${Math.abs(netProfit / summary.totalCosts * 100).toFixed(1)}%`}
                changeType={netProfit > 0 ? "positive" : "negative"}
                colorClass="bg-green-100 text-green-600"
                changeClass={netProfit > 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                icon={DollarSign}
              />
              <div className="absolute top-2 right-2 group relative">
                <button className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                  <HelpCircle className="h-4 w-4" />
                </button>
                <div className="absolute right-0 top-8 w-80 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="font-semibold mb-1">Ganancia Neta</div>
                  <div className="mb-2">Es el dinero que realmente nos queda después de pagar todos los costos.</div>
                  <div className="text-xs text-gray-300">
                    <strong>Cálculo:</strong> Ingresos Totales - Costos Totales<br/>
                    <strong>Incluye:</strong> Marketing, publicidad, salarios, etc.
                  </div>
                  <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 rotate-45"></div>
                </div>
              </div>
            </div>
          </>
        )}
        <div className="relative">
          <MetricCard
            title="Total de Fuentes"
            value={summary.totalSources.toString()}
            subtitle="Canales de leads activos"
            change={`${summary.totalSources} fuentes`}
            changeType="positive"
            colorClass="bg-indigo-100 text-indigo-600"
            changeClass="bg-indigo-100 text-indigo-800"
            icon={Target}
          />
          <div className="absolute top-2 right-2 group relative">
            <button className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
              <HelpCircle className="h-4 w-4" />
            </button>
            <div className="absolute right-0 top-8 w-80 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="font-semibold mb-1">Fuentes de Leads</div>
              <div className="mb-2">Son todos los canales de donde vienen los clientes potenciales.</div>
              <div className="text-xs text-gray-300">
                <strong>Ejemplos:</strong> Google, Facebook, referencias, radio, TV<br/>
                <strong>Beneficio:</strong> Diversificar y no depender de un solo canal
              </div>
              <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 rotate-45"></div>
            </div>
          </div>
        </div>
        <div className="relative">
          <MetricCard
            title="Tasa Lead → Consulta"
            value={`${leadToConsultRate.toFixed(1)}%`}
            subtitle="Conversión de leads a consultas"
            change={`${leadToConsultRate.toFixed(1)}% conversion`}
            changeType="positive"
            colorClass="bg-blue-100 text-blue-600"
            changeClass="bg-blue-100 text-blue-800"
            icon={Phone}
          />
          <div className="absolute top-2 right-2 group relative">
            <button className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
              <HelpCircle className="h-4 w-4" />
            </button>
            <div className="absolute right-0 top-8 w-80 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="font-semibold mb-1">Tasa Lead → Consulta</div>
              <div className="mb-2">Muestra qué porcentaje de leads realmente programan una consulta.</div>
              <div className="text-xs text-gray-300">
                <strong>Cálculo:</strong> (Total consultas ÷ Total leads) × 100<br/>
                <strong>Indicador:</strong> Tasa alta = leads de buena calidad
              </div>
              <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 rotate-45"></div>
            </div>
          </div>
        </div>
        <div className="relative">
          <MetricCard
            title="Tasa de Asistencia"
            value={`${summary.avgShowUpRate.toFixed(1)}%`}
            subtitle="% que asisten a consultas"
            change={`${summary.avgShowUpRate.toFixed(1)}% attendance`}
            changeType="positive"
            colorClass="bg-orange-100 text-orange-600"
            changeClass="bg-orange-100 text-orange-800"
            icon={CheckCircle}
          />
          <div className="absolute top-2 right-2 group relative">
            <button className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
              <HelpCircle className="h-4 w-4" />
            </button>
            <div className="absolute right-0 top-8 w-80 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="font-semibold mb-1">Tasa de Asistencia</div>
              <div className="mb-2">Muestra qué porcentaje de personas que programaron consulta realmente asistieron.</div>
              <div className="text-xs text-gray-300">
                <strong>Cálculo:</strong> (Asistencias ÷ Consultas programadas) × 100<br/>
                <strong>Indicador:</strong> Tasa alta = clientes realmente interesados
              </div>
              <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 rotate-45"></div>
            </div>
          </div>
        </div>
        <div className="relative">
          <MetricCard
            title="Leads Totales"
            value={summary.totalLeads.toLocaleString()}
            subtitle="Total de leads generados"
            change={`${summary.totalLeads} leads`}
            changeType="positive"
            colorClass="bg-green-100 text-green-600"
            changeClass="bg-green-100 text-green-800"
            icon={Users}
          />
          <div className="absolute top-2 right-2 group relative">
            <button className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
              <HelpCircle className="h-4 w-4" />
            </button>
            <div className="absolute right-0 top-8 w-80 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="font-semibold mb-1">Leads (Clientes Potenciales)</div>
              <div className="mb-2">Son personas que han mostrado interés en nuestros servicios.</div>
              <div className="text-xs text-gray-300">
                <strong>Origen:</strong> Anuncios, referencias, Google, redes sociales<br/>
                <strong>Proceso:</strong> Punto de partida del proceso de ventas
              </div>
              <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 rotate-45"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Cost & Revenue Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {showROI && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="h-5 w-5 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-900">Análisis de Costos</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Costo por Lead</span>
                <span className="font-semibold text-gray-900">${costPerLead.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Ingreso por Lead</span>
                <span className="font-semibold text-green-600">${revenuePerLead.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Costos Totales</span>
                <span className="font-semibold text-red-600">${summary.totalCosts.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-gray-600">Ingresos Totales</span>
                <span className="font-semibold text-green-600">${summary.totalRevenue.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Target className="h-5 w-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Funnel de Conversión</h3>
          </div>
          <div className="space-y-3">
            <div className="relative">
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">Leads Totales</span>
                <span className="text-sm font-medium">{summary.totalLeads.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-purple-600 h-3 rounded-full" style={{width: "100%"}}></div>
              </div>
            </div>
            <div className="relative">
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">Leads Calificados</span>
                <span className="text-sm font-medium">{summary.totalQualifiedLeads.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-blue-500 h-3 rounded-full" style={{width: `${(summary.totalQualifiedLeads/summary.totalLeads)*100}%`}}></div>
              </div>
            </div>
            <div className="relative">
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">Consultas</span>
                <span className="text-sm font-medium">{summary.totalConsults.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-green-500 h-3 rounded-full" style={{width: `${(summary.totalConsults/summary.totalLeads)*100}%`}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All Sources Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">
              Todas las Fuentes de Leads ({Object.keys(sourceBreakdown).length} fuentes)
            </h3>
            <div className="group relative">
              <button className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                <HelpCircle className="h-4 w-4" />
              </button>
              <div className="absolute right-0 top-8 w-80 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="font-semibold mb-1">Tabla de Fuentes</div>
                <div className="mb-2">Muestra todas las fuentes de clientes potenciales con opciones de ordenamiento.</div>
                <div className="text-xs text-gray-300">
                  <strong>Función:</strong> Identificar las fuentes más efectivas<br/>
                  <strong>Columnas:</strong> Cada etapa del proceso de ventas
                </div>
                <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 rotate-45"></div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {showROI && (
              <span className="text-xs text-gray-500 bg-yellow-50 px-2 py-1 rounded">
                ROI habilitado
              </span>
            )}
            <span className="text-xs text-gray-500 bg-blue-50 px-2 py-1 rounded">
              Ordenado por: {
                sortBy === "leads" ? "Total de Leads" :
                sortBy === "qualified" ? "Leads Calificados" :
                sortBy === "consultations" ? "Consultas" :
                sortBy === "revenue" ? "Ingresos" :
                sortBy === "conversion" ? "Tasa de Conversión" :
                sortBy === "roi" ? "ROI" :
                "Orden Alfabético"
              } ({sortOrder === "desc" ? "Mayor a menor" : "Menor a mayor"})
            </span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-medium text-gray-600">Fuente</th>
                <th className="text-right py-3 px-2 font-medium text-gray-600">Leads</th>
                <th className="text-right py-3 px-2 font-medium text-gray-600">Calificados</th>
                <th className="text-right py-3 px-2 font-medium text-gray-600">Consultas</th>
                <th className="text-right py-3 px-2 font-medium text-gray-600">Asistencia</th>
                <th className="text-right py-3 px-2 font-medium text-gray-600">Nuevos Casos</th>
                <th className="text-right py-3 px-2 font-medium text-gray-600">Ingresos</th>
                {showROI && (
                  <th className="text-right py-3 px-2 font-medium text-gray-600">ROI</th>
                )}
              </tr>
            </thead>
            <tbody>
              {(() => {
                // Sort the sources based on selected criteria
                const sortedSources = Object.entries(sourceBreakdown).sort(([nameA, dataA], [nameB, dataB]) => {
                  let comparison = 0;
                  
                  switch (sortBy) {
                    case "leads":
                      comparison = dataA["Total leads"] - dataB["Total leads"];
                      break;
                    case "qualified":
                      comparison = dataA["Qualified Leads"] - dataB["Qualified Leads"];
                      break;
                    case "consultations":
                      comparison = dataA.Consults - dataB.Consults;
                      break;
                    case "revenue":
                      comparison = dataA.Revenue - dataB.Revenue;
                      break;
                    case "conversion":
                      const convA = (dataA["New Matters"] / Math.max(dataA.Consults, 1)) * 100;
                      const convB = (dataB["New Matters"] / Math.max(dataB.Consults, 1)) * 100;
                      comparison = convA - convB;
                      break;
                    case "roi":
                      comparison = dataA.ROI - dataB.ROI;
                      break;
                    case "alphabetical":
                      comparison = nameA.localeCompare(nameB);
                      break;
                    default:
                      comparison = dataA["Total leads"] - dataB["Total leads"];
                  }
                  
                  return sortOrder === "desc" ? -comparison : comparison;
                });

                return sortedSources.map(([sourceName, data], index) => {
                  const conversionRate = (data["New Matters"] / Math.max(data.Consults, 1)) * 100;
                  const attendanceRate = data.Consults > 0 ? (data.Consults / Math.max(data.Consults, 1) * 100) : 0;
                  
                  return (
                    <tr key={sourceName} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                          <span className="text-sm font-medium text-gray-900 truncate max-w-[250px]" title={sourceName}>
                            {sourceName}
                          </span>
                        </div>
                      </td>
                      <td className="text-right py-3 px-2 text-sm text-gray-900">
                        {data["Total leads"]}
                      </td>
                      <td className="text-right py-3 px-2 text-sm text-gray-600">
                        {data["Qualified Leads"]}
                      </td>
                      <td className="text-right py-3 px-2 text-sm text-gray-600">
                        {data.Consults}
                      </td>
                      <td className="text-right py-3 px-2 text-sm text-gray-600">
                        {attendanceRate.toFixed(1)}%
                      </td>
                      <td className="text-right py-3 px-2 text-sm text-gray-600">
                        {data["New Matters"]}
                      </td>
                      <td className="text-right py-3 px-2 text-sm text-gray-900">
                        ${data.Revenue.toLocaleString()}
                      </td>
                      {showROI && (
                        <td className="text-right py-3 px-2">
                          <span className={`text-sm font-semibold ${
                            data.ROI > 0 ? 'text-green-600' : data.ROI < 0 ? 'text-red-600' : 'text-gray-600'
                          }`}>
                            {data.ROI.toFixed(1)}%
                          </span>
                        </td>
                      )}
                    </tr>
                  );
                });
              })()}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}