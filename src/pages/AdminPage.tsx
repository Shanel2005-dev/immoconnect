import { Link } from 'react-router-dom';
import { MapPin, CheckCircle2, XCircle, ShieldCheck, Inbox } from 'lucide-react';
import { useProperties } from '../context/PropertiesContext';
import { typeLabel } from '../utils/propertyType';

export default function AdminPage() {
  const { properties, updateProperty, removeProperty } = useProperties();
  const pending = properties.filter((p) => p.approved === false);

  return (
    <div className="min-h-screen bg-[#EFE7D4] py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck size={24} className="text-[#14532D]" />
          <h1 className="text-2xl font-extrabold text-gray-800">Modération des annonces</h1>
        </div>
        <p className="text-gray-500 mb-8">Approuvez ou refusez les nouvelles annonces avant qu'elles n'apparaissent publiquement.</p>

        {pending.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center text-gray-400 flex flex-col items-center gap-3">
            <Inbox size={36} className="opacity-30" />
            <p>Aucune annonce en attente de validation.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pending.map((prop) => (
              <div key={prop.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col sm:flex-row gap-4">
                <img src={prop.photos[0]} alt="" className="w-full sm:w-32 h-32 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="bg-[#14532D] text-white text-xs px-2 py-0.5 rounded-full font-medium">{prop.purpose === 'vente' ? 'À vendre' : 'À louer'}</span>
                    <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full font-medium">{typeLabel(prop)}</span>
                  </div>
                  <Link to={`/property/${prop.id}`} className="font-bold text-gray-800 hover:underline">{prop.title}</Link>
                  <p className="flex items-center gap-1 text-gray-400 text-xs mt-1"><MapPin size={11} />{prop.neighborhood}, {prop.city}</p>
                  <p className="font-bold text-[#14532D] text-sm mt-1">{prop.price.toLocaleString()} FCFA{prop.purpose === 'location' ? '/mois' : ''}</p>
                  <p className="text-gray-500 text-xs mt-1">Propriétaire : {prop.agentName}</p>
                </div>
                <div className="flex sm:flex-col gap-2 shrink-0">
                  <button
                    onClick={() => updateProperty(prop.id, { approved: true })}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-[#14532D] text-white text-sm font-semibold px-4 py-2.5 rounded-lg hover:bg-[#052e16] transition-colors"
                  >
                    <CheckCircle2 size={15} /> Approuver
                  </button>
                  <button
                    onClick={() => removeProperty(prop.id)}
                    className="flex-1 flex items-center justify-center gap-1.5 border border-red-200 text-red-600 text-sm font-semibold px-4 py-2.5 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <XCircle size={15} /> Refuser
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
