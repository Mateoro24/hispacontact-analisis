import { zohoCRM, ZohoLead } from '../integrations/zoho-crm';
import { storage } from '../storage';

// Mapeo de fuentes de leads de Zoho a nuestro sistema
const LEAD_SOURCE_MAPPING: { [key: string]: string } = {
  'Website': 'Website',
  'Google Ads': 'Google Ads', 
  'Facebook': 'Facebook',
  'Meta Ads': 'Meta Ads',
  'Referral': 'Referidos',
  'Current Client': 'Current Client',
  'Walk In': 'Walk In',
  'Advertisement': 'Meta Ads',
  'Trade Show': 'Events',
  'Web Download': 'Website',
  'Web Research': 'SEO',
  'Chat': 'Website'
};

// Estado de conversión mapping
const CONVERSION_STATUS_MAPPING: { [key: string]: string } = {
  'lead': 'New Lead',
  'qualified': 'Qualified',
  'consultation_scheduled': 'Consultation Scheduled',
  'consultation_attended': 'Consultation Attended', 
  'converted': 'New Matter',
  'lost': 'Lost'
};

export class DataSyncService {
  private lastSyncTimestamp: Date | null = null;
  private syncInterval: NodeJS.Timeout | null = null;

  constructor() {
    this.loadLastSyncTimestamp();
  }

  // Cargar último timestamp de sincronización
  private async loadLastSyncTimestamp(): Promise<void> {
    // En una implementación real, esto vendría de la base de datos
    this.lastSyncTimestamp = new Date(Date.now() - 24 * 60 * 60 * 1000); // Último día por defecto
  }

  // Guardar timestamp de sincronización
  private async saveLastSyncTimestamp(timestamp: Date): Promise<void> {
    this.lastSyncTimestamp = timestamp;
    // En una implementación real, guardarías esto en la base de datos
  }

  // Transformar lead de Zoho a nuestro formato
  private transformZohoLead(zohoLead: ZohoLead) {
    const mappedSource = LEAD_SOURCE_MAPPING[zohoLead.lead_source] || zohoLead.lead_source;
    
    return {
      source: mappedSource,
      totalLeads: 1,
      qualifiedLeads: zohoLead.conversion_status === 'qualified' ? 1 : 0,
      consults: zohoLead.consultation_date ? 1 : 0,
      showUp: zohoLead.consultation_attended ? 1 : 0,
      newMatters: zohoLead.conversion_status === 'converted' ? 1 : 0,
      revenue: zohoLead.conversion_status === 'converted' ? (zohoLead.estimated_value || 0) : 0,
      costs: 0, // Los costos se manejarían por separado
      createdAt: new Date(zohoLead.created_time),
      modifiedAt: new Date(zohoLead.modified_time),
      externalId: zohoLead.id,
      specialist: zohoLead.owner.name
    };
  }

  // Sincronización completa (primera vez o resincronización)
  async fullSync(): Promise<{ success: boolean; synced: number; errors: number }> {
    console.log('Iniciando sincronización completa con Zoho CRM...');
    
    let synced = 0;
    let errors = 0;
    let page = 1;
    const perPage = 200;

    try {
      while (true) {
        const zohoLeads = await zohoCRM.getLeads(page, perPage);
        
        if (zohoLeads.length === 0) break;

        for (const zohoLead of zohoLeads) {
          try {
            const transformedLead = this.transformZohoLead(zohoLead);
            await this.upsertLeadData(transformedLead);
            synced++;
          } catch (error) {
            console.error(`Error processing lead ${zohoLead.id}:`, error);
            errors++;
          }
        }

        page++;
        if (zohoLeads.length < perPage) break;
      }

      await this.saveLastSyncTimestamp(new Date());
      console.log(`Sincronización completa finalizada: ${synced} leads sincronizados, ${errors} errores`);
      
      return { success: true, synced, errors };
    } catch (error) {
      console.error('Error en sincronización completa:', error);
      return { success: false, synced, errors: errors + 1 };
    }
  }

  // Sincronización incremental (solo cambios recientes)
  async incrementalSync(): Promise<{ success: boolean; synced: number; errors: number }> {
    if (!this.lastSyncTimestamp) {
      return this.fullSync();
    }

    console.log(`Sincronización incremental desde: ${this.lastSyncTimestamp.toISOString()}`);
    
    let synced = 0;
    let errors = 0;

    try {
      const modifiedLeads = await zohoCRM.getModifiedLeads(this.lastSyncTimestamp);
      
      for (const zohoLead of modifiedLeads) {
        try {
          const transformedLead = this.transformZohoLead(zohoLead);
          await this.upsertLeadData(transformedLead);
          synced++;
        } catch (error) {
          console.error(`Error processing modified lead ${zohoLead.id}:`, error);
          errors++;
        }
      }

      await this.saveLastSyncTimestamp(new Date());
      console.log(`Sincronización incremental finalizada: ${synced} leads actualizados, ${errors} errores`);
      
      return { success: true, synced, errors };
    } catch (error) {
      console.error('Error en sincronización incremental:', error);
      return { success: false, synced, errors: errors + 1 };
    }
  }

  // Actualizar o insertar datos de lead
  private async upsertLeadData(leadData: any): Promise<void> {
    // En una implementación real, tendrías tablas específicas para leads
    // Por ahora, actualizamos los datos agregados por fuente
    
    // Esta sería la lógica para actualizar tu estructura de datos
    // según el diseño de tu base de datos
  }

  // Procesar webhook en tiempo real
  async processWebhook(payload: any): Promise<boolean> {
    try {
      const zohoLead = await zohoCRM.handleWebhook(payload);
      
      if (zohoLead) {
        const transformedLead = this.transformZohoLead(zohoLead);
        await this.upsertLeadData(transformedLead);
        
        // Emitir evento para actualización en tiempo real del frontend
        this.emitDataUpdate(transformedLead);
        
        console.log(`Webhook procesado para lead: ${zohoLead.id}`);
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Error procesando webhook:', error);
      return false;
    }
  }

  // Emitir evento de actualización (para WebSocket o SSE)
  private emitDataUpdate(data: any): void {
    // Aquí emitirías la actualización al frontend
    // Usando WebSocket, Server-Sent Events, etc.
    console.log('Emitiendo actualización de datos:', data);
  }

  // Iniciar sincronización automática
  startAutoSync(intervalMinutes: number = 15): void {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
    }

    this.syncInterval = setInterval(() => {
      this.incrementalSync();
    }, intervalMinutes * 60 * 1000);

    console.log(`Auto-sincronización iniciada cada ${intervalMinutes} minutos`);
  }

  // Detener sincronización automática
  stopAutoSync(): void {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
      this.syncInterval = null;
      console.log('Auto-sincronización detenida');
    }
  }
}

export const dataSyncService = new DataSyncService();