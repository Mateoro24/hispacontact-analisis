import express from 'express';
import { dataSyncService } from '../services/data-sync';
import { zohoCRM } from '../integrations/zoho-crm';

const router = express.Router();

// Endpoint para sincronización manual completa
router.post('/sync/full', async (req, res) => {
  try {
    console.log('Iniciando sincronización completa manual...');
    const result = await dataSyncService.fullSync();
    
    res.json({
      success: result.success,
      message: `Sincronización completa: ${result.synced} leads procesados, ${result.errors} errores`,
      synced: result.synced,
      errors: result.errors
    });
  } catch (error) {
    console.error('Error en sincronización completa:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno durante la sincronización',
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
});

// Endpoint para sincronización incremental
router.post('/sync/incremental', async (req, res) => {
  try {
    console.log('Iniciando sincronización incremental manual...');
    const result = await dataSyncService.incrementalSync();
    
    res.json({
      success: result.success,
      message: `Sincronización incremental: ${result.synced} leads actualizados, ${result.errors} errores`,
      synced: result.synced,
      errors: result.errors
    });
  } catch (error) {
    console.error('Error en sincronización incremental:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno durante la sincronización',
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
});

// Endpoint para iniciar/detener auto-sincronización
router.post('/sync/auto/:action', (req, res) => {
  const { action } = req.params;
  const { interval } = req.body;

  try {
    if (action === 'start') {
      const intervalMinutes = interval || 15;
      dataSyncService.startAutoSync(intervalMinutes);
      
      res.json({
        success: true,
        message: `Auto-sincronización iniciada cada ${intervalMinutes} minutos`
      });
    } else if (action === 'stop') {
      dataSyncService.stopAutoSync();
      
      res.json({
        success: true,
        message: 'Auto-sincronización detenida'
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Acción no válida. Use "start" o "stop"'
      });
    }
  } catch (error) {
    console.error('Error en auto-sincronización:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno',
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
});

// Webhook endpoint para recibir actualizaciones de Zoho en tiempo real
router.post('/webhook/zoho', async (req, res) => {
  try {
    console.log('Webhook recibido de Zoho:', req.body);
    
    // Validar webhook (en producción deberías verificar la firma)
    const success = await dataSyncService.processWebhook(req.body);
    
    if (success) {
      res.status(200).json({ success: true, message: 'Webhook procesado correctamente' });
    } else {
      res.status(400).json({ success: false, message: 'Error procesando webhook' });
    }
  } catch (error) {
    console.error('Error en webhook de Zoho:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno procesando webhook',
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
});

// Endpoint para verificar estado de conexión con Zoho
router.get('/sync/status', async (req, res) => {
  try {
    // Intentar hacer una llamada simple a Zoho para verificar conectividad
    const testLeads = await zohoCRM.getLeads(1, 1);
    
    res.json({
      success: true,
      connected: true,
      message: 'Conexión con Zoho CRM activa',
      lastTest: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error verificando conexión con Zoho:', error);
    res.status(200).json({
      success: false,
      connected: false,
      message: 'Error de conexión con Zoho CRM',
      error: error instanceof Error ? error.message : 'Error desconocido',
      lastTest: new Date().toISOString()
    });
  }
});

export { router as syncRoutes };