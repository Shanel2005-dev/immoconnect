import type { Property } from '../types';

export function typeLabel(p: Pick<Property, 'type' | 'customType'>): string {
  if (p.type === 'autre') return p.customType || 'Autre';
  return p.type.charAt(0).toUpperCase() + p.type.slice(1);
}

export interface TypeFieldConfig {
  surfaceLabel: string;
  showRooms: boolean;
  roomsLabel: string;
  showSalons: boolean;
  salonsLabel: string;
  /** 'count' = champ numérique "Salles de bain", 'access' = choix Sanitaire intérieur/extérieur, 'none' = masqué */
  bathroomsMode: 'count' | 'access' | 'none';
  featureOptions: string[];
}

export const typeFieldConfig: Record<Property['type'], TypeFieldConfig> = {
  maison: {
    surfaceLabel: 'Surface (m²)', showRooms: true, roomsLabel: 'Chambres', showSalons: true, salonsLabel: 'Salons', bathroomsMode: 'count',
    featureOptions: ['Jardin', 'Garage', 'Climatisation', 'Forage', 'Gardien', 'Groupe électrogène', 'Cour clôturée', 'Titre foncier'],
  },
  appartement: {
    surfaceLabel: 'Surface (m²)', showRooms: true, roomsLabel: 'Chambres', showSalons: true, salonsLabel: 'Salons', bathroomsMode: 'count',
    featureOptions: ['Meublé', 'Balcon', 'Parking', 'Sécurité 24h', 'Internet fibre', 'Ascenseur'],
  },
  terrain: {
    surfaceLabel: 'Surface du terrain (m²)', showRooms: false, roomsLabel: '', showSalons: false, salonsLabel: '', bathroomsMode: 'none',
    featureOptions: ['Titré', 'Clôturé', 'Voie bitumée/pavée', 'Électricité à proximité', 'Eau courante à proximité'],
  },
  bureau: {
    surfaceLabel: 'Surface (m²)', showRooms: true, roomsLabel: 'Nombre de bureaux', showSalons: false, salonsLabel: '', bathroomsMode: 'count',
    featureOptions: ['Climatisation', 'Fibre optique', 'Parking', 'Groupe électrogène', 'Salle de réunion', 'Sécurité'],
  },
  boutique: {
    surfaceLabel: 'Surface (m²)', showRooms: false, roomsLabel: '', showSalons: false, salonsLabel: '', bathroomsMode: 'none',
    featureOptions: ['Vitrine', 'Entrepôt attenant', 'Climatisation', 'Emplacement passant'],
  },
  chambre: {
    surfaceLabel: 'Surface (m²)', showRooms: true, roomsLabel: 'Nombre de chambres', showSalons: true, salonsLabel: 'Nombre de salons', bathroomsMode: 'access',
    featureOptions: [
      'Meublée', 'Cuisine intérieure', 'Cuisine extérieure', 'Cour commune', 'Eau courante', 'Électricité',
      'Internet inclus', 'Sécurité', 'Idéal étudiant',
    ],
  },
  immeuble: {
    surfaceLabel: 'Surface totale (m²)', showRooms: true, roomsLabel: "Nombre d'appartements", showSalons: false, salonsLabel: '', bathroomsMode: 'none',
    featureOptions: ['Ascenseur', 'Parking', 'Gardien', 'Groupe électrogène'],
  },
  autre: {
    surfaceLabel: 'Surface (m²)', showRooms: true, roomsLabel: 'Pièces', showSalons: false, salonsLabel: '', bathroomsMode: 'count',
    featureOptions: [],
  },
};
