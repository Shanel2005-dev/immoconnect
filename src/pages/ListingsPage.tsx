import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { propertyTypes, neighborhoods } from '../data/mock';
import { SlidersHorizontal, SearchX } from 'lucide-react';
import { useProperties } from '../context/PropertiesContext';
import PropertyCard from '../components/PropertyCard';

export default function ListingsPage() {
  const { properties } = useProperties();
  const [params] = useSearchParams();
  const [type, setType] = useState(params.get('type') || '');
  const [neighborhood, setNeighborhood] = useState(params.get('neighborhood') || '');
  const [purpose, setPurpose] = useState(params.get('purpose') || '');
  const [maxPrice, setMaxPrice] = useState('');

  const filtered = properties.filter((p) => {
    return p.available !== false && p.approved !== false &&
      (!type || p.type === type) &&
      (!neighborhood || p.neighborhood === neighborhood) &&
      (!purpose || p.purpose === purpose) &&
      (!maxPrice || p.price <= parseInt(maxPrice));
  });

  return (
    <div className="min-h-screen bg-gray-700 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-7">
          <h1 className="text-3xl font-extrabold text-white">Annonces immobilières</h1>
          <p className="text-gray-400 mt-1">Parcourez les biens disponibles à Parakou et contactez le propriétaire en un clic.</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-8 flex flex-wrap gap-3 items-center">
          <SlidersHorizontal size={18} className="text-[#14532D] shrink-0" />
          {[
            { value: purpose, onChange: setPurpose, options: [['', 'Vente/Location'], ['vente', 'Vente'], ['location', 'Location']] },
            { value: type, onChange: setType, options: [['', 'Type'], ...propertyTypes.map((t) => [t, t.charAt(0).toUpperCase() + t.slice(1)])] },
            { value: neighborhood, onChange: setNeighborhood, options: [['', 'Quartier'], ...neighborhoods.map((n) => [n, n])] },
          ].map((s, i) => (
            <select key={i} value={s.value} onChange={(e) => s.onChange(e.target.value)}
              className="border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D] text-gray-700 text-sm bg-white">
              {s.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          ))}
          <input
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            type="number"
            placeholder="Prix max (FCFA)"
            className="border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D] text-sm w-40"
          />
        </div>

        <p className="text-gray-400 text-sm mb-4">
          <span className="font-semibold text-white">{filtered.length}</span> annonce{filtered.length > 1 ? 's' : ''} trouvée{filtered.length > 1 ? 's' : ''}
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-100 rounded-2xl py-16 flex flex-col items-center text-center text-gray-400">
            <SearchX size={32} className="mb-3" />
            <p className="font-medium">Aucune annonce ne correspond à ces critères.</p>
          </div>
        )}
      </div>
    </div>
  );
}
