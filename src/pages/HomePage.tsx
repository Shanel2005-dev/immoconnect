import { Link } from 'react-router-dom';
import { Home, MapPinned, ShieldCheck, Star, ChevronRight } from 'lucide-react';
import { neighborhoods } from '../data/mock';
import { useProperties } from '../context/PropertiesContext';
import PropertyCard from '../components/PropertyCard';

const NEIGHBORHOOD_COUNT = neighborhoods.length;

export default function HomePage() {
  const { properties } = useProperties();

  const availableProperties = properties.filter((p) => p.available !== false && p.approved !== false);
  const featured = availableProperties.filter((p) => p.verified).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#EFE7D4]">
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[600px] flex items-center bg-[#14532D]">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Ahouandji_view.jpg/1280px-Ahouandji_view.jpg"
          alt="Vue aérienne d'un quartier au Bénin"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(6,20,12,0.3)0%,rgba(8,24,15,0.25)45%,rgba(6,20,12,0.65)100%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center text-white w-full">
          <div className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold mb-7 uppercase tracking-widest" style={{ backgroundColor: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.28)', color: 'rgba(255,255,255,0.92)' }}>
            <Home size={13} /> N°1 de l'immobilier à Parakou
          </div>
          <h1 className="font-extrabold leading-tight tracking-tight mb-5 drop-shadow-xl" style={{ fontSize: 'clamp(2.6rem,6vw,4rem)', textShadow: '0 2px 24px rgba(0,0,0,0.6)' }}>
            L'immobilier à Parakou,<br /><span style={{ color: '#C9BFA5' }}>simplifié.</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.85)', textShadow: '0 1px 8px rgba(0,0,0,0.6)' }}>
            Achat, location, estimation — des centaines de biens immobiliers à Titirou, Guéma, Banikanni et dans tous les quartiers de Parakou.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/listings" className="font-bold px-8 py-4 rounded-xl transition-all hover:scale-105" style={{ backgroundColor: '#C9BFA5', color: '#14532D', boxShadow: '0 8px 30px rgba(0,0,0,0.3)' }}>Voir les annonces</Link>
            <Link to="/estimation" className="font-semibold px-8 py-4 rounded-xl transition-all hover:bg-white/20" style={{ border: '2px solid rgba(255,255,255,0.45)', color: '#fff', backdropFilter: 'blur(8px)', backgroundColor: 'rgba(255,255,255,0.08)' }}>Estimer mon bien</Link>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="bg-white border-b border-gray-100 py-6 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: Home, value: availableProperties.length.toString(), label: 'Annonces actives' },
            { icon: ShieldCheck, value: '3', label: 'Agents certifiés' },
            { icon: Star, value: '95%', label: 'Clients satisfaits' },
            { icon: MapPinned, value: String(NEIGHBORHOOD_COUNT), label: 'Quartiers couverts' },
          ].map(({ icon: Icon, value, label }, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <Icon size={18} className="text-[#8B7D65] mb-1" />
              <p className="text-2xl font-extrabold text-[#14532D]">{value}</p>
              <p className="text-gray-500 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured properties */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[#8B7D65] font-bold text-xs uppercase tracking-widest mb-1">Sélection</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">Annonces vedettes</h2>
            </div>
            <Link to="/listings" className="text-[#14532D] hover:underline flex items-center gap-1 text-sm font-semibold">Voir tout <ChevronRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        </div>
      </section>

      {/* Estimation CTA */}
      <section className="bg-[#14532D] py-16 px-4 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Estimez votre bien gratuitement</h2>
        <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">Notre algorithme analyse le marché immobilier de Parakou pour vous donner une estimation précise.</p>
        <Link to="/estimation" className="bg-[#F3F1E7] text-[#14532D] px-8 py-3 rounded-xl font-bold hover:bg-white transition-colors inline-flex items-center gap-2">
          <Star size={20} /> Estimer mon bien
        </Link>
      </section>
    </div>
  );
}
