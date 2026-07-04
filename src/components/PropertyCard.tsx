import { Link } from 'react-router-dom';
import { MapPin, BedDouble, Ruler, MessageCircle, CheckCircle2 } from 'lucide-react';
import { mockAgents } from '../data/mock';
import { whatsappLink } from '../utils/whatsapp';
import { typeLabel } from '../utils/propertyType';
import type { Property } from '../types';

export default function PropertyCard({ property }: { property: Property }) {
  const agent = mockAgents.find((a) => a.id === property.agentId);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 overflow-hidden group flex flex-col">
      <Link to={`/property/${property.id}`} className="block">
        <div className="relative h-48 overflow-hidden bg-gray-100">
          <img
            src={property.photos[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/40 to-transparent" />
          <div className="absolute top-3 left-3 flex gap-1.5">
            <span className="bg-[#14532D] text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
              {property.purpose === 'vente' ? 'À vendre' : 'À louer'}
            </span>
            <span className="bg-white/90 text-gray-700 text-[11px] font-semibold px-2.5 py-1 rounded-full">
              {typeLabel(property)}
            </span>
          </div>
          {property.verified && (
            <span className="absolute top-3 right-3 bg-white/95 text-[#14532D] text-[11px] font-semibold px-2 py-1 rounded-full flex items-center gap-1">
              <CheckCircle2 size={12} /> Vérifié
            </span>
          )}
        </div>
        <div className="p-4 pb-3">
          <h3 className="font-bold text-gray-800 text-[15px] leading-snug line-clamp-1 mb-1">{property.title}</h3>
          <p className="flex items-center gap-1 text-gray-400 text-xs mb-3">
            <MapPin size={12} /> {property.neighborhood}, {property.city}
          </p>
          <div className="flex items-center justify-between">
            <p className="font-extrabold text-[#14532D] text-lg leading-none">
              {(property.price >= 1000000 ? `${(property.price / 1000000).toFixed(1)}M` : property.price.toLocaleString())} FCFA
              {property.purpose === 'location' && <span className="text-gray-400 font-medium text-xs">/mois</span>}
            </p>
            <div className="flex items-center gap-2.5 text-xs text-gray-500">
              {property.rooms > 0 && (
                <span className="flex items-center gap-1"><BedDouble size={13} /> {property.rooms}</span>
              )}
              <span className="flex items-center gap-1"><Ruler size={13} /> {property.surface}m²</span>
            </div>
          </div>
        </div>
      </Link>
      {agent && (
        <a
          href={whatsappLink(agent.phone, `Bonjour, je suis intéressé(e) par votre bien "${property.title}" sur ImmoConnect.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto flex items-center justify-center gap-2 bg-[#25D366] text-white text-sm font-semibold py-2.5 hover:bg-[#1ebc59] transition-colors"
        >
          <MessageCircle size={15} /> Contacter sur WhatsApp
        </a>
      )}
    </div>
  );
}
