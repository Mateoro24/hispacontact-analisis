import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  RefreshCw, 
  Zap, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Database,
  Settings,
  AlertCircle,
  Wifi,
  WifiOff
} from "lucide-react";

interface SyncStatus {
  connected: boolean;
  lastSync: string | null;
  autoSyncEnabled: boolean;
  autoSyncInterval: number;
  isLoading: boolean;
  error: string | null;
}

interface SyncResult {
  success: boolean;
  synced: number;
  errors: number;
  message: string;
}

export function RealTimeSyncPanel() {
  const [syncStatus, setSyncStatus] = useState<SyncStatus>({
    connected: false,
    lastSync: null,
    autoSyncEnabled: false,
    autoSyncInterval: 15,
    isLoading: false,
    error: null
  });

  const [syncResult, setSyncResult] = useState<SyncResult | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  // Verificar estado de conexión al cargar
  useEffect(() => {
    checkConnectionStatus();
  }, []);

  // Verificar estado de conexión con Zoho CRM
  const checkConnectionStatus = async () => {
    try {
      const response = await fetch('/api/sync/status');
      const data = await response.json();
      
      setSyncStatus(prev => ({
        ...prev,
        connected: data.connected,
        error: data.connected ? null : data.message
      }));
    } catch (error) {
      setSyncStatus(prev => ({
        ...prev,
        connected: false,
        error: 'Error verificando conexión'
      }));
    }
  };

  // Sincronización completa
  const handleFullSync = async () => {
    setIsSyncing(true);
    setSyncResult(null);
    
    try {
      const response = await fetch('/api/sync/full', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      const result = await response.json();
      setSyncResult(result);
      
      if (result.success) {
        setSyncStatus(prev => ({
          ...prev,
          lastSync: new Date().toISOString()
        }));
      }
    } catch (error) {
      setSyncResult({
        success: false,
        synced: 0,
        errors: 1,
        message: 'Error de conexión durante la sincronización'
      });
    } finally {
      setIsSyncing(false);
    }
  };

  // Sincronización incremental
  const handleIncrementalSync = async () => {
    setIsSyncing(true);
    setSyncResult(null);
    
    try {
      const response = await fetch('/api/sync/incremental', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      const result = await response.json();
      setSyncResult(result);
      
      if (result.success) {
        setSyncStatus(prev => ({
          ...prev,
          lastSync: new Date().toISOString()
        }));
      }
    } catch (error) {
      setSyncResult({
        success: false,
        synced: 0,
        errors: 1,
        message: 'Error de conexión durante la sincronización'
      });
    } finally {
      setIsSyncing(false);
    }
  };

  // Toggle auto-sincronización
  const toggleAutoSync = async () => {
    try {
      const action = syncStatus.autoSyncEnabled ? 'stop' : 'start';
      const response = await fetch(`/api/sync/auto/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ interval: syncStatus.autoSyncInterval })
      });
      
      const result = await response.json();
      
      if (result.success) {
        setSyncStatus(prev => ({
          ...prev,
          autoSyncEnabled: !prev.autoSyncEnabled
        }));
      }
    } catch (error) {
      console.error('Error toggling auto-sync:', error);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Sincronización en Tiempo Real
          </div>
          <div className="flex items-center gap-2">
            {syncStatus.connected ? (
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <Wifi className="h-3 w-3 mr-1" />
                Conectado
              </Badge>
            ) : (
              <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                <WifiOff className="h-3 w-3 mr-1" />
                Desconectado
              </Badge>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Estado de Conexión */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${syncStatus.connected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <div>
              <p className="font-medium">Zoho CRM</p>
              <p className="text-sm text-gray-600">
                {syncStatus.connected ? 'Conexión activa' : 'Sin conexión'}
              </p>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={checkConnectionStatus}
            className="flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Verificar
          </Button>
        </div>

        {/* Error Display */}
        {syncStatus.error && (
          <div className="flex gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-red-800">Error de Conexión</p>
              <p className="text-sm text-red-700">{syncStatus.error}</p>
            </div>
          </div>
        )}

        {/* Controles de Sincronización */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button 
            onClick={handleFullSync}
            disabled={isSyncing || !syncStatus.connected}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
          >
            {isSyncing ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Sincronizando...
              </>
            ) : (
              <>
                <Database className="h-4 w-4" />
                Sincronización Completa
              </>
            )}
          </Button>
          
          <Button 
            variant="outline"
            onClick={handleIncrementalSync}
            disabled={isSyncing || !syncStatus.connected}
            className="flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Actualizar Cambios
          </Button>
        </div>

        {/* Auto-sincronización */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-purple-600" />
              <span className="font-medium">Auto-sincronización</span>
            </div>
            <Button
              variant={syncStatus.autoSyncEnabled ? "default" : "outline"}
              size="sm"
              onClick={toggleAutoSync}
              disabled={!syncStatus.connected}
              className={syncStatus.autoSyncEnabled ? "bg-purple-600 hover:bg-purple-700" : ""}
            >
              {syncStatus.autoSyncEnabled ? 'Activa' : 'Inactiva'}
            </Button>
          </div>
          
          <p className="text-sm text-gray-600 mb-2">
            Actualización automática cada {syncStatus.autoSyncInterval} minutos
          </p>
          
          {syncStatus.autoSyncEnabled && (
            <div className="flex items-center gap-2 text-sm text-green-600">
              <CheckCircle className="h-4 w-4" />
              Monitoreando cambios automáticamente
            </div>
          )}
        </div>

        {/* Resultado de Sincronización */}
        {syncResult && (
          <div className={`p-4 rounded-lg border ${
            syncResult.success 
              ? 'bg-green-50 border-green-200' 
              : 'bg-red-50 border-red-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              {syncResult.success ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
              <span className={`font-medium ${
                syncResult.success ? 'text-green-800' : 'text-red-800'
              }`}>
                {syncResult.success ? 'Sincronización Exitosa' : 'Error en Sincronización'}
              </span>
            </div>
            
            <p className={`text-sm mb-2 ${
              syncResult.success ? 'text-green-700' : 'text-red-700'
            }`}>
              {syncResult.message}
            </p>
            
            <div className="flex gap-4 text-xs">
              <span className="text-green-600">
                ✓ {syncResult.synced} sincronizados
              </span>
              {syncResult.errors > 0 && (
                <span className="text-red-600">
                  ✗ {syncResult.errors} errores
                </span>
              )}
            </div>
          </div>
        )}

        {/* Última Sincronización */}
        {syncStatus.lastSync && (
          <div className="text-sm text-gray-600 flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Última sincronización: {new Date(syncStatus.lastSync).toLocaleString()}
          </div>
        )}

        {/* Progreso de Sincronización */}
        {isSyncing && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Sincronizando datos...</span>
              <span>En progreso</span>
            </div>
            <Progress value={undefined} className="h-2" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}