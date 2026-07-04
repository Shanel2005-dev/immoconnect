export interface Property {
  id: string;
  title: string;
  type: 'maison' | 'appartement' | 'terrain' | 'bureau' | 'boutique' | 'chambre' | 'immeuble' | 'autre';
  customType?: string;
  purpose: 'vente' | 'location';
  price: number;
  surface: number;
  rooms: number;
  salons?: number;
  bathrooms: number;
  sanitaire?: 'interieur' | 'exterieur';
  city: string;
  neighborhood: string;
  address: string;
  mapLink?: string;
  description: string;
  features: string[];
  photos: string[];
  agentId: string;
  agentName: string;
  views: number;
  createdAt: string;
  verified: boolean;
  available: boolean;
  /** Set to false when an owner publishes a new listing; an admin must approve it before it appears publicly. */
  approved: boolean;
}

export interface Agent {
  id: string;
  name: string;
  photo: string;
  phone: string;
  email: string;
  listings: number;
  rating: number;
  agency: string;
}
