import { useState } from 'react';
import { neighborhoods, propertyTypes } from '../data/mock';
import { Calculator, TrendingUp, Sparkles, Info, Home, Ruler } from 'lucide-react';

export default function EstimationPage() {
  const [form, setForm] = useState({ neighborhood: '', surface: '', type: '', floor: '', rooms: '' });
  const [result, setResult] = useState<{ low: number; mid: number; high: number } | null>(null);
  const [loading, setLoading] = useState(false);

  const basePrices: Record<string, number> = {
    'Titirou': 110000, 'Guéma': 95000, 'Banikanni': 90000,
    'Zongo': 100000, 'Albarika': 120000, 'Tranza': 85000,
    'Ladji': 70000, 'Arzèkè': 60000,
  };

  const estimate = () => {
    setLoading(true);
    setTimeout(() => {
      const base = basePrices[form.neighborhood] || 200000;
      const surface = parseInt(form.surface) || 100;
      const mid = base * surface;
      setResult({ low: Math.round(mid * 0.85), mid: Math.round(mid), high: Math.round(mid * 1.15) });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#EFE7D4] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold mb-4 uppercase tracking-widest bg-[#14532D] text-white">
            <Sparkles size={13} /> Outil gratuit
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-3">Estimez votre bien en quelques secondes</h1>
          <p className="text-gray-600 max-w-xl mx-auto">Notre algorithme analyse le marché immobilier de Parakou, quartier par quartier, pour vous donner une fourchette de prix réaliste.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
            <h2 className="font-bold text-gray-800 flex items-center gap-2 pb-2 border-b border-gray-100">
              <Home size={17} className="text-[#14532D]" /> Caractéristiques du bien
            </h2>

            {[
              { label: 'Quartier *', field: 'neighborhood', type: 'select', options: neighborhoods },
              { label: 'Type de bien *', field: 'type', type: 'select', options: propertyTypes },
            ].map(({ label, field, options }) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                <select value={form[field as keyof typeof form]} onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D] text-gray-700 bg-white">
                  <option value="">Sélectionner...</option>
                  {(options as string[]).map((o) => <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
                </select>
              </div>
            ))}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Surface (m²) *</label>
              <div className="relative">
                <Ruler size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={form.surface} onChange={(e) => setForm({ ...form, surface: e.target.value })} type="number" placeholder="Ex: 150"
                  className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D]" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Chambres</label>
                <input value={form.rooms} onChange={(e) => setForm({ ...form, rooms: e.target.value })} type="number" placeholder="Ex: 3"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Étage</label>
                <input value={form.floor} onChange={(e) => setForm({ ...form, floor: e.target.value })} type="number" placeholder="0 = RDC"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D]" />
              </div>
            </div>

            <button onClick={estimate} disabled={!form.neighborhood || !form.surface || loading}
              className="w-full bg-[#14532D] text-white py-3.5 rounded-xl font-bold hover:bg-[#052e16] transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-sm">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Calculator size={20} />}
              {loading ? 'Calcul en cours...' : 'Estimer le prix'}
            </button>
          </div>

          {/* Result */}
          <div className="space-y-4">
            {result ? (
              <>
                <div className="bg-[#14532D] text-white rounded-2xl p-6 text-center shadow-sm">
                  <p className="text-sm text-white/70 mb-2 uppercase tracking-widest font-semibold">Estimation moyenne</p>
                  <p className="text-3xl font-extrabold">{result.mid.toLocaleString()} FCFA</p>
                  <p className="text-sm text-white/60 mt-2">pour {form.surface}m² à {form.neighborhood}</p>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><TrendingUp size={18} className="text-[#14532D]" /> Fourchette estimée</h3>
                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden mb-4">
                    <div className="h-full bg-gradient-to-r from-[#8B7D65] via-[#14532D] to-[#8B7D65] rounded-full" />
                  </div>
                  {[
                    { label: 'Estimation basse', value: result.low, color: 'text-gray-500' },
                    { label: 'Estimation médiane', value: result.mid, color: 'text-[#14532D]' },
                    { label: 'Estimation haute', value: result.high, color: 'text-gray-500' },
                  ].map((r, i) => (
                    <div key={i} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-gray-600 text-sm">{r.label}</span>
                      <span className={`font-bold text-sm ${r.color}`}>{r.value.toLocaleString()} FCFA</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white border border-gray-100 rounded-2xl p-4 text-sm text-gray-600 flex gap-3 shadow-sm">
                  <Info size={18} className="text-[#8B7D65] shrink-0 mt-0.5" />
                  <p><span className="font-bold text-gray-800">Estimation indicative. </span>Ce calcul est basé sur les prix du marché local. Pour une estimation précise, contactez un de nos agents certifiés.</p>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center text-gray-400 flex flex-col items-center gap-4 h-full justify-center">
                <div className="w-16 h-16 rounded-2xl bg-[#EFE7D4] flex items-center justify-center">
                  <Calculator size={28} className="text-[#8B7D65]" />
                </div>
                <p className="max-w-xs">Remplissez le formulaire et cliquez sur « Estimer » pour obtenir une estimation.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
