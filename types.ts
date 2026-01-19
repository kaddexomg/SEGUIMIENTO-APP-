
export enum PortabilityStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  AT_RISK = 'AT_RISK',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  promotion: '$50' | '$100' | string; // Columna de promoción
  window: '24h' | '48h' | '72h' | string; // Ventana de cambio
  status: PortabilityStatus;
  lastContact?: string;
  amount: number; // Valor numérico para dashboard
  equipment: string; // Alias para compatibilidad con componentes existentes
  deadline: string; // Alias para compatibilidad con componentes existentes
  branch: string;
}

export interface Message {
  id: string;
  clientId: string;
  text: string;
  timestamp: string;
  sender: 'ai' | 'user' | 'client';
  type: 'whatsapp' | 'system';
}

export interface WhatsAppConfig {
  mode: 'redirect' | 'api';
  accessToken?: string;
  phoneNumberId?: string;
  wabaId?: string;
  templates: WhatsAppTemplate[];
}

export interface WhatsAppTemplate {
  id: string;
  name: string;
  language: string;
  category: 'MARKETING' | 'UTILITY' | 'AUTHENTICATION';
  body: string;
}
