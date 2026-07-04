import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { mockAgents } from '../data/mock';
import { MapPin, ChevronLeft, Phone, MessageCircle, Eye, CheckCircle, Maximize2, ExternalLink, Home } from 'lucide-react';
import { whatsappLink } from '../utils/whatsapp';
import { typeLabel } from '../utils/propertyType';
import { useProperties } from '../context/PropertiesContext';

export default function PropertyPage() {
  const { id } = useParams<{ id: string }>();
  const { properties } = useProperties();
  const property = properties.find((p) => p.id === id);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [show360, setShow360] = useState(false);

  if (!property) return <div className="min-h-screen flex items-center justify-center text-gray-500">Propriété introuvable.</div>;

  const agent = mockAgents.find((a) => a.id === property.agentId);
  const isAvailable = property.available !== false;
  const isPending = property.approved === false;

  return (
    <div className="min-h-screen bg-[#EFE7D4] py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <Link to="/listings" className="flex items-center gap-1 text-[#14532D] hover:underline mb-6">
          <ChevronLeft size={18} /> Retour aux annonces
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Photo gallery */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="relative h-80">
                {show360 ? (
                  <div className="w-full h-full bg-gradient-to-r from-[#14532D] via-[#1c6b3a] to-[#14532D] flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-2">🏠</div>
                      <p className="font-bold">Vue 360° — {property.title}</p>
                      <p className="text-white/60 text-sm mt-1">Glissez pour explorer</p>
                    </div>
                  </div>
                ) : (
                  <img src={property.photos[photoIdx]} alt="" className="w-full h-full object-cover" />
                )}
                <button onClick={() => setShow360(!show360)} className="absolute top-3 right-3 bg-white/90 text-gray-800 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 hover:bg-white transition-colors">
                  <Maximize2 size={14} /> {show360 ? 'Photos' : 'Vue 360°'}
                </button>
              </div>
              {property.photos.length > 1 && (
                <div className="flex gap-2 p-3">
                  {property.photos.map((photo, i) => (
                    <button key={i} onClick={() => { setPhotoIdx(i); setShow360(false); }}
                      className={`w-16 h-12 rounded-lg overflow-hidden border-2 ${photoIdx === i ? 'border-[#14532D]' : 'border-transparent'}`}>
                      <img src={photo} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="bg-[#14532D] text-white text-sm px-3 py-1 rounded-full">{property.purpose === 'vente' ? 'À vendre' : 'À louer'}</span>
                <span className="bg-[#F3F1E7] text-[#14532D] text-sm px-3 py-1 rounded-full">{typeLabel(property)}</span>
                {property.verified && <span className="bg-green-50 text-green-700 text-sm px-3 py-1 rounded-full flex items-center gap-1"><CheckCircle size={13} /> Vérifié</span>}
                {isPending && <span className="bg-[#EFE7D4] text-[#8B7D65] text-sm px-3 py-1 rounded-full font-medium">En attente d'approbation</span>}
                {!isPending && !isAvailable && <span className="bg-gray-700 text-white text-sm px-3 py-1 rounded-full font-medium">{property.purpose === 'vente' ? 'Vendu' : 'Loué'}</span>}
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{property.title}</h1>
              <p className="flex items-center gap-1 text-gray-500 mb-4"><MapPin size={15} />{property.address}</p>

              <div className="grid grid-cols-3 gap-4 p-4 bg-[#F3F1E7]/50 rounded-xl mb-4">
                <div className="text-center">
                  <p className="text-xl font-bold text-[#14532D]">{property.surface}</p>
                  <p className="text-xs text-gray-500">m² surface</p>
                </div>
                {property.rooms > 0 && (
                  <div className="text-center">
                    <p className="text-xl font-bold text-[#14532D]">{property.rooms}</p>
                    <p className="text-xs text-gray-500">chambres</p>
                  </div>
                )}
                {!!property.salons && property.salons > 0 && (
                  <div className="text-center">
                    <p className="text-xl font-bold text-[#14532D]">{property.salons}</p>
                    <p className="text-xs text-gray-500">salon{property.salons > 1 ? 's' : ''}</p>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="text-center">
                    <p className="text-xl font-bold text-[#14532D]">{property.bathrooms}</p>
                    <p className="text-xs text-gray-500">salles de bain</p>
                  </div>
                )}
                {property.sanitaire && (
                  <div className="text-center">
                    <p className="text-xl font-bold text-[#14532D]">{property.sanitaire === 'interieur' ? 'Intérieur' : 'Extérieur'}</p>
                    <p className="text-xs text-gray-500">sanitaire</p>
                  </div>
                )}
              </div>

              <p className="text-gray-600 leading-relaxed mb-4">{property.description}</p>

              <div>
                <h3 className="font-bold text-gray-800 mb-2">Équipements & caractéristiques</h3>
                <div className="flex flex-wrap gap-2">
                  {property.features.map((f) => (
                    <span key={f} className="flex items-center gap-1 bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                      <CheckCircle size={13} className="text-green-500" />{f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Price */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <p className="text-3xl font-bold text-[#14532D]">{property.price.toLocaleString()} FCFA</p>
              {property.purpose === 'location' && <p className="text-gray-400 text-sm">/mois</p>}
              <p className="text-gray-400 text-xs mt-1 flex items-center gap-1"><Eye size={12} />{property.views} vues</p>
            </div>

            {/* Agent contact */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-800 mb-3">Contacter l'agent</h3>
              <div className="flex items-center gap-3">
                {agent && <img src={agent.photo} alt={agent.name} className="w-11 h-11 rounded-full object-cover border-2 border-[#F3F1E7]" />}
                <div>
                  <p className="font-semibold text-gray-800 leading-tight">{property.agentName}</p>
                  {agent && <p className="text-xs text-gray-400">{agent.agency}</p>}
                </div>
              </div>
              {isPending ? (
                <p className="mt-3 text-sm text-[#8B7D65] bg-[#EFE7D4] rounded-xl p-3 text-center">
                  Cette annonce est en attente de validation par un administrateur.
                </p>
              ) : isAvailable ? (
                <div className="space-y-3 mt-3">
                  {agent && (
                    <a href={`tel:${agent.phone.replace(/\s/g, '')}`} className="w-full bg-[#14532D] text-white py-3 rounded-xl font-bold hover:bg-[#052e16] transition-colors flex items-center justify-center gap-2">
                      <Phone size={18} /> Appeler
                    </a>
                  )}
                  {agent && (
                    <a
                      href={whatsappLink(agent.phone, `Bonjour, je suis intéressé(e) par votre bien "${property.title}" sur ImmoConnect.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#25D366] text-white py-3 rounded-xl font-bold hover:bg-[#1ebc59] transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={18} /> Contacter sur WhatsApp
                    </a>
                  )}
                </div>
              ) : (
                <p className="mt-3 text-sm text-gray-500 bg-gray-50 rounded-xl p-3 text-center">
                  Ce bien n'est plus disponible ({property.purpose === 'vente' ? 'vendu' : 'loué'}).
                </p>
              )}
            </div>

            {/* Map */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-800 mb-3">Localisation</h3>
              <a
                href={property.mapLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${property.address}, ${property.neighborhood}, ${property.city}, Bénin`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 bg-gray-100 hover:bg-[#F3F1E7] rounded-xl h-20 px-4 text-gray-600 text-sm transition-colors"
              >
                <span className="flex items-center gap-2"><MapPin size={18} className="text-[#14532D]" /> {property.neighborhood}, {property.city}</span>
                <ExternalLink size={15} className="text-gray-400 group-hover:text-[#14532D]" />
              </a>
            </div>

            {/* Owner CTA */}
            <div className="bg-[#F3F1E7] rounded-2xl p-5">
              <h3 className="font-bold text-[#14532D] flex items-center gap-2 mb-1"><Home size={16} /> Vous êtes propriétaire à Parakou ?</h3>
              <p className="text-sm text-[#14532D]/80 mb-3">Publiez votre bien et recevez des demandes de clients directement sur WhatsApp.</p>
              <Link to="/register?next=/publier-annonce" className="inline-block w-full text-center bg-[#14532D] text-white py-2.5 rounded-xl font-bold hover:bg-[#052e16] transition-colors text-sm">
                Publier mon bien
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
