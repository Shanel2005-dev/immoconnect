import { Link } from 'react-router-dom';
import { ShieldCheck, MessageCircle, MapPinned, Home, Star } from 'lucide-react';
import { mockAgents, neighborhoods } from '../data/mock';

const values = [
  { icon: ShieldCheck, title: 'Confiance', text: "Des annonces vérifiées par notre équipe, sans arnaque ni fausse annonce." },
  { icon: MessageCircle, title: 'Simplicité', text: "Contactez directement le propriétaire sur WhatsApp, sans intermédiaire ni frais cachés." },
  { icon: MapPinned, title: 'Proximité', text: "Une équipe basée à Parakou qui connaît chaque quartier, chaque marché, chaque prix." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#EFE7D4]">
      <section className="bg-[#14532D] text-white py-16 px-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold mb-4 uppercase tracking-widest bg-white/10 border border-white/20">
          <Home size={13} /> À propos
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold mb-4">L'immobilier à Parakou, en toute confiance</h1>
        <p className="text-white/75 max-w-2xl mx-auto text-lg">
          ImmoConnect est la première plateforme immobilière dédiée à Parakou : trouvez, publiez et gérez des biens sans intermédiaire, avec un contact direct par WhatsApp.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-16">
          <div>
            <p className="text-[#8B7D65] font-bold text-xs uppercase tracking-widest mb-2">Notre histoire</p>
            <h2 className="text-2xl font-extrabold text-gray-800 mb-4">Née d'un constat simple</h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              À Parakou, trouver un logement ou vendre un terrain passait presque toujours par le bouche-à-oreille ou des intermédiaires coûteux. ImmoConnect met en relation directe les propriétaires et les clients, quartier par quartier.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Aujourd'hui, des dizaines de propriétaires publient leurs biens et des centaines de personnes trouvent leur maison, appartement ou terrain chaque mois à Parakou.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 grid grid-cols-2 gap-6 text-center">
            <div>
              <p className="text-3xl font-extrabold text-[#14532D]">{neighborhoods.length}</p>
              <p className="text-gray-500 text-sm mt-1">Quartiers couverts</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-[#14532D]">{mockAgents.length}</p>
              <p className="text-gray-500 text-sm mt-1">Agents certifiés</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-[#14532D]">100%</p>
              <p className="text-gray-500 text-sm mt-1">Contact direct</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-[#14532D]">0 FCFA</p>
              <p className="text-gray-500 text-sm mt-1">Frais pour les clients</p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <p className="text-[#8B7D65] font-bold text-xs uppercase tracking-widest mb-2 text-center">Nos valeurs</p>
          <h2 className="text-2xl font-extrabold text-gray-800 mb-8 text-center">Pourquoi choisir ImmoConnect</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="w-11 h-11 rounded-xl bg-[#EFE7D4] flex items-center justify-center mb-4">
                  <Icon size={20} className="text-[#14532D]" />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[#8B7D65] font-bold text-xs uppercase tracking-widest mb-2 text-center">L'équipe</p>
          <h2 className="text-2xl font-extrabold text-gray-800 mb-8 text-center">Des agents qui connaissent Parakou</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockAgents.map((agent) => (
              <div key={agent.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
                <img src={agent.photo} alt={agent.name} className="w-16 h-16 rounded-full object-cover mx-auto mb-3 border-2 border-[#EFE7D4]" />
                <h3 className="font-bold text-gray-800">{agent.name}</h3>
                <p className="text-gray-400 text-xs mb-2">{agent.agency}</p>
                <p className="flex items-center justify-center gap-1 text-sm text-[#8B7D65] font-semibold">
                  <Star size={13} fill="currentColor" /> {agent.rating} · {agent.listings} annonces
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-gray-100 py-14 px-4 text-center">
        <h2 className="text-2xl font-extrabold text-gray-800 mb-3">Une question ? Un bien à publier ?</h2>
        <p className="text-gray-500 mb-6">Notre équipe vous répond rapidement, à Parakou.</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/contact" className="bg-[#14532D] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#052e16] transition-colors">Nous contacter</Link>
          <Link to="/listings" className="border-2 border-[#14532D] text-[#14532D] px-6 py-3 rounded-xl font-bold hover:bg-[#EFE7D4] transition-colors">Voir les annonces</Link>
        </div>
      </section>
    </div>
  );
}
