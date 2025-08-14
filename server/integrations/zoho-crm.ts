import { z } from 'zod';

// Esquemas de validación para datos de Zoho CRM
export const ZohoLeadSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  first_name: z.string(),
  last_name: z.string(),
  company: z.string().optional(),
  lead_source: z.string(),
  lead_status: z.string(),
  created_time: z.string(),
  modified_time: z.string(),
  owner: z.object({
    name: z.string(),
    id: z.string()
  }),
  // Campos personalizados específicos de tu negocio
  consultation_date: z.string().optional(),
  consultation_attended: z.boolean().optional(),
  case_type: z.string().optional(),
  estimated_value: z.number().optional(),
  conversion_status: z.enum(['lead', 'qualified', 'consultation_scheduled', 'consultation_attended', 'converted', 'lost']).optional()
});

export type ZohoLead = z.infer<typeof ZohoLeadSchema>;

export class ZohoCRMIntegration {
  private clientId: string;
  private clientSecret: string;
  private refreshToken: string;
  private accessToken: string | null = null;
  private tokenExpiry: Date | null = null;

  constructor() {
    // Estas serían variables de entorno
    this.clientId = process.env.ZOHO_CLIENT_ID || '';
    this.clientSecret = process.env.ZOHO_CLIENT_SECRET || '';
    this.refreshToken = process.env.ZOHO_REFRESH_TOKEN || '';
  }

  // Autenticación con Zoho
  private async getAccessToken(): Promise<string> {
    if (this.accessToken && this.tokenExpiry && new Date() < this.tokenExpiry) {
      return this.accessToken;
    }

    try {
      const response = await fetch('https://accounts.zoho.com/oauth/v2/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          refresh_token: this.refreshToken,
          client_id: this.clientId,
          client_secret: this.clientSecret,
          grant_type: 'refresh_token'
        })
      });

      const data = await response.json();
      
      if (data.access_token) {
        this.accessToken = data.access_token;
        this.tokenExpiry = new Date(Date.now() + (data.expires_in * 1000));
        return this.accessToken;
      }
      
      throw new Error('Failed to refresh access token');
    } catch (error) {
      console.error('Error refreshing Zoho token:', error);
      throw error;
    }
  }

  // Obtener leads desde Zoho CRM
  async getLeads(page = 1, perPage = 200): Promise<ZohoLead[]> {
    try {
      const token = await this.getAccessToken();
      
      const response = await fetch(
        `https://www.zohoapis.com/crm/v2/Leads?page=${page}&per_page=${perPage}`, 
        {
          headers: {
            'Authorization': `Zoho-oauthtoken ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const data = await response.json();
      
      if (data.data) {
        return data.data.map((lead: any) => ZohoLeadSchema.parse(lead));
      }
      
      return [];
    } catch (error) {
      console.error('Error fetching Zoho leads:', error);
      return [];
    }
  }

  // Obtener leads modificados desde una fecha específica
  async getModifiedLeads(sinceDate: Date): Promise<ZohoLead[]> {
    try {
      const token = await this.getAccessToken();
      const formattedDate = sinceDate.toISOString();
      
      const response = await fetch(
        `https://www.zohoapis.com/crm/v2/Leads?cvid=all&modified_since=${formattedDate}`,
        {
          headers: {
            'Authorization': `Zoho-oauthtoken ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const data = await response.json();
      
      if (data.data) {
        return data.data.map((lead: any) => ZohoLeadSchema.parse(lead));
      }
      
      return [];
    } catch (error) {
      console.error('Error fetching modified Zoho leads:', error);
      return [];
    }
  }

  // Webhook para recibir actualizaciones en tiempo real
  async handleWebhook(payload: any): Promise<ZohoLead | null> {
    try {
      // Validar que es un webhook válido de Zoho
      if (payload.module === 'Leads' && payload.operation) {
        const leadData = payload.data;
        return ZohoLeadSchema.parse(leadData);
      }
      return null;
    } catch (error) {
      console.error('Error processing Zoho webhook:', error);
      return null;
    }
  }

  // Crear lead en Zoho (para sincronización bidireccional)
  async createLead(leadData: Partial<ZohoLead>): Promise<string | null> {
    try {
      const token = await this.getAccessToken();
      
      const response = await fetch('https://www.zohoapis.com/crm/v2/Leads', {
        method: 'POST',
        headers: {
          'Authorization': `Zoho-oauthtoken ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          data: [leadData]
        })
      });

      const data = await response.json();
      
      if (data.data && data.data[0].code === 'SUCCESS') {
        return data.data[0].details.id;
      }
      
      return null;
    } catch (error) {
      console.error('Error creating Zoho lead:', error);
      return null;
    }
  }
}

export const zohoCRM = new ZohoCRMIntegration();