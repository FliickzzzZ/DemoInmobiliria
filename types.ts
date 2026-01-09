
export type LeadCategory = 'Viable' | 'Complejo' | 'Spam';

export interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  budget: number;
  lastContactDays: number; // Days since last contact
  notes: string;
  avatar: string;
  category: LeadCategory;
  classificationReason: string; // The "Why" it was classified this way
}

export interface KPI {
  title: string;
  value: string | number;
  subValue?: string;
  trend: number;
  iconType: 'total' | 'viable' | 'complex' | 'spam' | 'revenue' | 'properties' | 'clients' | 'growth';
}

export interface UserProfile {
  name: string;
  role: string;
  email: string;
  avatar: string;
  location: string;
}

export interface NotificationItem {
  id: number;
  title: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning';
}

export interface EmailMessage {
  id: number;
  sender: string;
  email: string;
  subject: string;
  preview: string;
  body: string;
  date: string;
  read: boolean;
  avatar: string;
  archived: boolean;
  deleted: boolean;
}

export interface Property {
  id: number;
  title: string;
  price: number;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  type?: string;
  status?: 'Venta' | 'Alquiler' | 'Vendido';
  description?: string;
  agent?: {
    name: string;
    phone: string;
    image: string;
  };
}

export type ViewState = 'Dashboard' | 'AllLeads' | 'LeadsViables' | 'LeadsComplejos' | 'Spam' | 'Analytics';
export type ModalState = 'none' | 'settings' | 'profile' | 'notifications' | 'addLead';
