import { Link, Navigate } from 'react-router-dom';
import { mockAgents } from '../data/mock';
import { Plus, Eye, CheckCircle, Clock, Home, Star, Pencil, Ban, RotateCcw, Sparkles, BadgeCheck, Hourglass } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProperties } from '../context/PropertiesContext';

const CURRENT_OWNER_ID = 'a1';

export default function DashboardPage() {
  const { isLoggedIn, needsPayment, trialDaysLeft, isSubscribed } = useAuth();
  const { properties, setAvailability } = useProperties();
  const owner = mockAgents.find((a) => a.id === CURRENT_OWNER_ID)!;

  if (!isLoggedIn) return <Navigate to="/login?next=/tableau-de-bord" replace />;
  if (needsPayment) return <Navigate to="/abonnement" replace />;

  const myProperties = properties.filter((p) => p.agentId === CURRENT_OWNER_ID);
  const activeProperties = myProperties.filter((p) => p.available !== false);
  const pendingProperties = myProperties.filter((p) => p.approved === false);
  const totalViews = myProperties.reduce((sum, p) => sum + p.views, 0);

  return (
    <div className="min-h-screen bg-[#EFE7D4] py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold text-gray-800">Bonjour, {owner.name.split(' ')[0]} 👋</h1>
              {isSubscribed && (
                <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full">
                  <BadgeCheck size={13} /> Abonné
                </span>
              )}
            </div>
            <p className="text-gray-500">Voici le tableau de bord de vos annonces à Parakou.</p>
          </div>
          <Link to="/publier-annonce" className="bg-[#14532D] text-white px-5 py-3 rounded-xl font-bold hover:bg-[#052e16] transition-colors flex items-center gap-2">
            <Plus size={18} /> Publier une nouvelle annonce
          </Link>
        </div>

        {!isSubscribed && (
          <div className="bg-[#14532D] text-white rounded-2xl p-4 mb-8 flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-sm">
              <Sparkles size={16} className="text-[#C9BFA5]" />
              Il vous reste <span className="font-bold">{Math.max(trialDaysLeft, 0)} jour{trialDaysLeft > 1 ? 's' : ''}</span> d'essai gratuit, puis 1 000 FCFA/mois.
            </p>
            <Link to="/abonnement" className="bg-white/15 hover:bg-white/25 transition-colors px-4 py-1.5 rounded-lg text-sm font-semibold shrink-0">
              S'abonner maintenant
            </Link>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Home, label: 'Annonces actives', value: activeProperties.length },
            { icon: Eye, label: 'Vues cumulées', value: totalViews },
            { icon: Star, label: 'Note moyenne', value: owner.rating.toFixed(1) },
            { icon: Clock, label: 'En attente de validation', value: pendingProperties.length },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <Icon size={18} className="text-[#14532D] mb-2" />
              <p className="text-2xl font-bold text-gray-800">{value}</p>
              <p className="text-gray-500 text-xs">{label}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-800 mb-4">Mes annonces</h2>
          <div className="space-y-3">
            {myProperties.map((prop) => {
              const available = prop.available !== false;
              const pending = prop.approved === false;
              const soldLabel = prop.purpose === 'vente' ? 'vendu' : 'loué';
              return (
                <div key={prop.id} className="p-3 rounded-xl border border-gray-100 hover:border-[#14532D]/30 transition-colors">
                  <Link to={`/property/${prop.id}`} className="flex items-center gap-4">
                    <img src={prop.photos[0]} alt="" className={`w-16 h-16 rounded-lg object-cover shrink-0 ${!available || pending ? 'grayscale opacity-70' : ''}`} />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 text-sm line-clamp-1">{prop.title}</p>
                      <p className="text-gray-400 text-xs">{prop.neighborhood}, {prop.city}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-bold text-[#14532D] text-sm">{prop.price.toLocaleString()} FCFA{prop.purpose === 'location' ? '/mois' : ''}</p>
                      {pending ? (
                        <span className="inline-flex items-center gap-1 text-xs text-[#8B7D65] font-medium">
                          <Hourglass size={12} /> En attente d'approbation
                        </span>
                      ) : !available ? (
                        <span className="inline-flex items-center gap-1 text-xs text-gray-500 font-medium capitalize">
                          <Ban size={12} /> {soldLabel}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-green-600 font-medium">
                          <CheckCircle size={12} /> Publiée
                        </span>
                      )}
                    </div>
                  </Link>
                  <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                    <Link
                      to={`/publier-annonce/${prop.id}`}
                      className="flex-1 flex items-center justify-center gap-1.5 text-sm font-medium border border-gray-200 text-gray-600 rounded-lg py-2 hover:bg-gray-50 transition-colors"
                    >
                      <Pencil size={14} /> Modifier
                    </Link>
                    {available ? (
                      <button
                        onClick={() => setAvailability(prop.id, false)}
                        className="flex-1 flex items-center justify-center gap-1.5 text-sm font-medium border border-gray-200 text-gray-600 rounded-lg py-2 hover:bg-gray-50 transition-colors capitalize"
                      >
                        <Ban size={14} /> Marquer {soldLabel}
                      </button>
                    ) : (
                      <button
                        onClick={() => setAvailability(prop.id, true)}
                        className="flex-1 flex items-center justify-center gap-1.5 text-sm font-medium border border-green-200 text-green-700 rounded-lg py-2 hover:bg-green-50 transition-colors"
                      >
                        <RotateCcw size={14} /> Remettre en ligne
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
