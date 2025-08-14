import { LucideIcon } from "lucide-react";
import { ArrowUp, ArrowDown, Minus, TrendingUp } from "lucide-react";

interface EnhancedMetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  changePercent?: number;
  previousValue?: string;
  colorClass: string;
  changeClass?: string;
  trend?: "up" | "down" | "stable";
  miniChart?: number[];
  status?: "excellent" | "good" | "warning" | "critical";
  target?: string;
  targetProgress?: number;
}

export function EnhancedMetricCard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  change, 
  changeType, 
  changePercent,
  previousValue,
  colorClass,
  changeClass,
  trend,
  miniChart,
  status,
  target,
  targetProgress
}: EnhancedMetricCardProps) {
  
  const getStatusColor = (status?: string) => {
    switch (status) {
      case "excellent": return "bg-green-100 text-green-800 border-green-200";
      case "good": return "bg-blue-100 text-blue-800 border-blue-200";
      case "warning": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "critical": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };
  
  const getStatusText = (status?: string) => {
    switch (status) {
      case "excellent": return "Excelente";
      case "good": return "Bueno";
      case "warning": return "Atención";
      case "critical": return "Crítico";
      default: return "Normal";
    }
  };
  
  const getTrendIcon = (trend?: string) => {
    switch (trend) {
      case "up": return <ArrowUp className="h-4 w-4 text-green-600" />;
      case "down": return <ArrowDown className="h-4 w-4 text-red-600" />;
      default: return <Minus className="h-4 w-4 text-gray-600" />;
    }
  };
  
  const renderMiniChart = (data: number[]) => {
    if (!data || data.length === 0) return null;
    
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    
    return (
      <div className="flex items-end space-x-1 h-8">
        {data.map((point, index) => {
          const height = ((point - min) / range) * 100;
          return (
            <div
              key={index}
              className="w-1 bg-blue-400 rounded-sm opacity-70"
              style={{ height: `${Math.max(height, 10)}%` }}
            />
          );
        })}
      </div>
    );
  };
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 relative overflow-hidden">
      {/* Status indicator */}
      {status && (
        <div className="absolute top-2 right-2">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(status)}`}>
            {getStatusText(status)}
          </span>
        </div>
      )}
      
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 ${colorClass} rounded-lg flex items-center justify-center relative`}>
            <Icon size={24} />
            {trend && (
              <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-sm">
                {getTrendIcon(trend)}
              </div>
            )}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {subtitle && (
              <p className="text-sm text-gray-500">{subtitle}</p>
            )}
          </div>
        </div>
        
        {miniChart && (
          <div className="hidden md:block">
            {renderMiniChart(miniChart)}
          </div>
        )}
      </div>
      
      {/* Comparison and change information */}
      <div className="space-y-2">
        {change && changeClass && (
          <div className="flex items-center justify-between">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${changeClass}`}>
              {getTrendIcon(trend)}
              <span className="ml-1">{change}</span>
            </span>
            {changePercent !== undefined && (
              <span className={`text-sm font-medium ${
                changePercent > 0 ? "text-green-600" : changePercent < 0 ? "text-red-600" : "text-gray-600"
              }`}>
                {changePercent > 0 ? "+" : ""}{changePercent.toFixed(1)}%
              </span>
            )}
          </div>
        )}
        
        {previousValue && (
          <div className="text-xs text-gray-500">
            Anterior: {previousValue}
          </div>
        )}
        
        {target && targetProgress !== undefined && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-gray-600">
              <span>Meta: {target}</span>
              <span>{targetProgress.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  targetProgress >= 100 ? "bg-green-500" : 
                  targetProgress >= 75 ? "bg-blue-500" : 
                  targetProgress >= 50 ? "bg-yellow-500" : "bg-red-500"
                }`}
                style={{ width: `${Math.min(targetProgress, 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>
      
      {/* Background gradient for visual appeal */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50 opacity-30 pointer-events-none" />
    </div>
  );
}