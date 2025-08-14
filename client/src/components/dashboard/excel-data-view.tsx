
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Loader2, Download, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ExcelDataRow {
  Mes: string;
  Especialista: string;
  "Consultas Programadas": number;
  Asistencias: number;
  "% Asistencias": string;
  "Buen Prospecto - No Contratado": number;
  "% Buen Prospecto": string;
  "Nuevos Casos": number;
  "% Nuevos Casos": string;
  "Pago Inicial": string;
  Ingresos: string;
}

export function ExcelDataView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("all");

  const { data: excelData, isLoading, error } = useQuery({
    queryKey: ["excel-data"],
    queryFn: async (): Promise<ExcelDataRow[]> => {
      const response = await fetch("/api/excel-data");
      if (!response.ok) {
        throw new Error("Error al cargar datos de Excel");
      }
      return response.json();
    },
  });

  const filteredData = excelData?.filter(row => {
    const matchesSearch = row.Especialista.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMonth = selectedMonth === "all" || row.Mes === selectedMonth;
    return matchesSearch && matchesMonth;
  }) || [];

  const months = [...new Set(excelData?.map(row => row.Mes) || [])];

  const formatCurrency = (value: string) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(parseFloat(value.replace(/[$,]/g, '')));
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Cargando datos de Excel...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error al cargar los datos</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Datos del Archivo Excel</h2>
            <p className="text-gray-600">Visualización completa de los datos originales</p>
          </div>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar por especialista..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md bg-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Todos los meses</option>
              {months.map(month => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="text-center">
            <p className="text-sm text-gray-600">Total de Registros</p>
            <p className="text-2xl font-bold text-blue-600">{filteredData.length}</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <p className="text-sm text-gray-600">Especialistas Únicos</p>
            <p className="text-2xl font-bold text-green-600">
              {new Set(filteredData.map(row => row.Especialista)).size}
            </p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <p className="text-sm text-gray-600">Meses Cubiertos</p>
            <p className="text-2xl font-bold text-purple-600">
              {new Set(filteredData.map(row => row.Mes)).size}
            </p>
          </div>
        </Card>
      </div>

      {/* Data Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold text-gray-900 min-w-[100px]">Mes</TableHead>
                <TableHead className="font-semibold text-gray-900 min-w-[180px]">Especialista</TableHead>
                <TableHead className="font-semibold text-gray-900 text-right min-w-[120px]">Consultas Prog.</TableHead>
                <TableHead className="font-semibold text-gray-900 text-right min-w-[100px]">Asistencias</TableHead>
                <TableHead className="font-semibold text-gray-900 text-right min-w-[110px]">% Asistencias</TableHead>
                <TableHead className="font-semibold text-gray-900 text-right min-w-[130px]">Buenos Prosp.</TableHead>
                <TableHead className="font-semibold text-gray-900 text-right min-w-[110px]">% Prospecto</TableHead>
                <TableHead className="font-semibold text-gray-900 text-right min-w-[110px]">Nuevos Casos</TableHead>
                <TableHead className="font-semibold text-gray-900 text-right min-w-[110px]">% Casos</TableHead>
                <TableHead className="font-semibold text-gray-900 text-right min-w-[120px]">Pago Inicial</TableHead>
                <TableHead className="font-semibold text-gray-900 text-right min-w-[120px]">Ingresos</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((row, index) => (
                <TableRow key={index} className="hover:bg-gray-50">
                  <TableCell className="font-medium">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {row.Mes}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium text-gray-900">
                    {row.Especialista}
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="font-mono">{row["Consultas Programadas"]}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="font-mono">{row.Asistencias}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      parseFloat(row["% Asistencias"]) >= 90 
                        ? 'bg-green-100 text-green-800' 
                        : parseFloat(row["% Asistencias"]) >= 75 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {row["% Asistencias"]}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="font-mono">{row["Buen Prospecto - No Contratado"]}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      parseFloat(row["% Buen Prospecto"]) >= 80 
                        ? 'bg-green-100 text-green-800' 
                        : parseFloat(row["% Buen Prospecto"]) >= 60 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {row["% Buen Prospecto"]}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="font-mono">{row["Nuevos Casos"]}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      parseFloat(row["% Nuevos Casos"]) >= 40 
                        ? 'bg-green-100 text-green-800' 
                        : parseFloat(row["% Nuevos Casos"]) >= 25 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {row["% Nuevos Casos"]}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="font-mono text-green-600 font-medium">
                      {formatCurrency(row["Pago Inicial"])}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="font-mono text-blue-600 font-bold">
                      {formatCurrency(row.Ingresos)}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {filteredData.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No se encontraron datos con los filtros aplicados</p>
        </div>
      )}
    </div>
  );
}
