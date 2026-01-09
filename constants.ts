
import { KPI, Lead, UserProfile, NotificationItem, EmailMessage, Property } from './types';

// Data prepared to test the "Auto-Classification Rules"
// Viable: Phone + Budget > 0 + Recent (<7 days)
// Complex: Missing Phone OR Budget 0 OR Old (>7 days)
// Spam: Weird names/emails or specific keywords

export const LEADS_DATA: Lead[] = [
  // --- EXISTING DATA ---
  { 
    id: 1, name: 'Roberto Gómez', email: 'roberto.g@gmail.com', phone: '+34 600 111 222', 
    budget: 450000, lastContactDays: 1, notes: 'Quiero concertar una visita para el piso del centro.', 
    category: 'Viable', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=1' 
  },
  { 
    id: 2, name: 'Elena Foster', email: 'elena.f@corporate.com', phone: '+34 655 222 333', 
    budget: 850000, lastContactDays: 2, notes: 'Interesada en propiedades de lujo. Disponibilidad inmediata.', 
    category: 'Viable', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=2' 
  },
  
  // --- NEW VIABLE LEADS (Valid Phone, Budget > 0, Recent Activity) ---
  { 
    id: 101, name: 'Carlos Ruiz', email: 'carlos.ruiz@tech.com', phone: '+34 611 222 333', 
    budget: 550000, lastContactDays: 2, notes: 'Busco ático en zona norte con terraza amplia.', 
    category: 'Viable', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=101' 
  },
  { 
    id: 102, name: 'Lucía Méndez', email: 'lucia.m@studio.com', phone: '+34 622 333 444', 
    budget: 350000, lastContactDays: 3, notes: 'Urge compra por traslado laboral. Pago al contado.', 
    category: 'Viable', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=102' 
  },
  { 
    id: 103, name: 'Marcos Alonso', email: 'malonso@lawfirm.es', phone: '+34 633 444 555', 
    budget: 900000, lastContactDays: 5, notes: 'Inversión para alquiler corporativo.', 
    category: 'Viable', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=103' 
  },
  { 
    id: 104, name: 'Sofía Vergara', email: 'sofia.v@design.com', phone: '+34 644 555 666', 
    budget: 1200000, lastContactDays: 1, notes: 'Chalet independiente con piscina.', 
    category: 'Viable', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=104' 
  },
  { 
    id: 105, name: 'Diego Torres', email: 'dtorres@music.com', phone: '+34 655 666 777', 
    budget: 250000, lastContactDays: 6, notes: 'Primera vivienda, hipoteca aprobada.', 
    category: 'Viable', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=105' 
  },

  // --- EXISTING COMPLEX ---
  { 
    id: 6, name: 'Ana Martínez', email: 'ana88@hotmail.com', phone: '', 
    budget: 200000, lastContactDays: 2, notes: 'Solo información por correo por favor.', 
    category: 'Complejo', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=6' 
  },
  { 
    id: 7, name: 'Javier Solis', email: 'javier.s@gmail.com', phone: '+34 600 000 000', 
    budget: 0, lastContactDays: 4, notes: 'No estoy seguro de cuánto me puede prestar el banco.', 
    category: 'Complejo', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=7' 
  },

  // --- NEW COMPLEX LEADS (Missing Info or Old) ---
  { 
    id: 201, name: 'Fernando Gil', email: 'fer.gil@yahoo.com', phone: '+34 666 777 888', 
    budget: 0, lastContactDays: 2, notes: 'Mirando opciones, sin presupuesto definido aún.', 
    category: 'Complejo', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=201' 
  },
  { 
    id: 202, name: 'Isabel Klein', email: 'isa.k@hotmail.com', phone: '+34 677 888 999', 
    budget: 300000, lastContactDays: 15, notes: 'Retomamos contacto en un mes (Lead Antiguo).', 
    category: 'Complejo', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=202' 
  },
  { 
    id: 203, name: 'Pedro Jiménez', email: 'pedro.jimenez@gmail.com', phone: '', 
    budget: 400000, lastContactDays: 1, notes: 'No quiero dar teléfono todavía.', 
    category: 'Complejo', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=203' 
  },
  { 
    id: 204, name: 'Clara Sánchez', email: 'clara.s@outlook.com', phone: '+34 688 999 000', 
    budget: 0, lastContactDays: 3, notes: 'Esperando tasación de su piso actual para saber budget.', 
    category: 'Complejo', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=204' 
  },
  { 
    id: 205, name: 'Raúl Martín', email: 'rmartin@tech.com', phone: '+34 699 000 111', 
    budget: 200000, lastContactDays: 20, notes: 'Interesado pero dejó de contestar hace semanas.', 
    category: 'Complejo', classificationReason: 'Manual', avatar: 'https://i.pravatar.cc/150?u=205' 
  },

  // --- NEW SPAM LEADS (Keywords or Bad Data) ---
  { 
    id: 301, name: 'Crypto King', email: 'invest@crypto-wealth.com', phone: '12345', 
    budget: 9999999, lastContactDays: 0, notes: 'Best crypt funds investment opportunities.', 
    category: 'Spam', classificationReason: 'Manual', avatar: 'https://ui-avatars.com/api/?name=C+K&background=red&color=fff' 
  },
  { 
    id: 302, name: 'SEO Ranking', email: 'admin@seo-rank-one.com', phone: '', 
    budget: 0, lastContactDays: 0, notes: 'Improve your google ranking instantly.', 
    category: 'Spam', classificationReason: 'Manual', avatar: 'https://ui-avatars.com/api/?name=S+R&background=red&color=fff' 
  },
  { 
    id: 303, name: 'Cheap Loans', email: 'loans@fast-cash.net', phone: '+1 555 0000', 
    budget: 0, lastContactDays: 1, notes: 'Get approved for investment today.', 
    category: 'Spam', classificationReason: 'Manual', avatar: 'https://ui-avatars.com/api/?name=C+L&background=red&color=fff' 
  },
  { 
    id: 304, name: 'Bo', email: 'bo@b.c', phone: '', 
    budget: 0, lastContactDays: 0, notes: 'Hi', 
    category: 'Spam', classificationReason: 'Manual', avatar: 'https://ui-avatars.com/api/?name=B&background=red&color=fff' 
  },
  { 
    id: 305, name: 'Prince Funds', email: 'funds@transfer-money.com', phone: '', 
    budget: 10000000, lastContactDays: 0, notes: 'Urgent funds transfer business proposal.', 
    category: 'Spam', classificationReason: 'Manual', avatar: 'https://ui-avatars.com/api/?name=P+F&background=red&color=fff' 
  },
];

export const KPI_DATA: KPI[] = [
  { title: 'Total Leads', value: 20, trend: 5, iconType: 'total' },
  { title: 'Potenciales (Prioridad)', value: 7, trend: 12, iconType: 'viable' },
  { title: 'Complejos (Seguimiento)', value: 8, trend: -5, iconType: 'complex' },
  { title: 'Detectados Spam', value: 5, trend: 2, iconType: 'spam' },
];

export const USER_PROFILE_DATA: UserProfile = {
  name: 'Beatriz Sáez',
  role: 'Senior Agent',
  email: 'bsaez.lujo@gmail.com',
  location: 'Madrid, La Moraleja',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200'
};

export const NOTIFICATIONS_DATA: NotificationItem[] = [
  { id: 1, title: 'Elena Foster ha visto el dossier', time: 'Hace 5 min', read: false, type: 'success' },
  { id: 2, title: 'Recordatorio: Llamar a Javier Solis', time: 'Hace 1 hora', read: false, type: 'warning' },
];

export const EMAILS_DATA: EmailMessage[] = []; 

export const PROPERTIES_DATA: Property[] = [
  {
    id: 1,
    title: 'Ático Centro Madrid',
    price: 450000,
    location: 'Madrid, Centro',
    beds: 2,
    baths: 2,
    sqft: 120,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&auto=format&fit=crop&q=60',
    status: 'Venta',
    type: 'Piso'
  },
  {
    id: 2,
    title: 'Chalet La Moraleja',
    price: 1300000,
    location: 'La Moraleja, Madrid',
    beds: 5,
    baths: 4,
    sqft: 500,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=500&auto=format&fit=crop&q=60',
    status: 'Venta',
    type: 'Chalet'
  },
  {
    id: 3,
    title: 'Piso Retiro',
    price: 320000,
    location: 'Madrid, Retiro',
    beds: 3,
    baths: 1,
    sqft: 90,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?w=500&auto=format&fit=crop&q=60',
    status: 'Venta',
    type: 'Piso'
  },
  {
    id: 4,
    title: 'Loft Industrial',
    price: 550000,
    location: 'Madrid, Malasaña',
    beds: 1,
    baths: 1,
    sqft: 75,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&auto=format&fit=crop&q=60',
    status: 'Alquiler',
    type: 'Loft'
  }
];

export const REVENUE_DATA = [
  { name: 'Ene', value: 4000, deals: 24 },
  { name: 'Feb', value: 3000, deals: 13 },
  { name: 'Mar', value: 2000, deals: 98 },
  { name: 'Abr', value: 2780, deals: 39 },
  { name: 'May', value: 1890, deals: 48 },
  { name: 'Jun', value: 2390, deals: 38 },
];
