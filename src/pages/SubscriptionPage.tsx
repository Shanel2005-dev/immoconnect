import { useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Smartphone, ShieldCheck, Sparkles, Clock } from 'lucide-react';
import { useAuth, TRIAL_DAYS, SUBSCRIPTION_PRICE_FCFA } from '../context/AuthContext';

export default function SubscriptionPage() {
  const { isLoggedIn, isSubscribed, trialDaysLeft, subscribe } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [phone, setPhone] = useState('');
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);

  if (!isLoggedIn) return <Navigate to="/login?next=/abonnement" replace />;

  const handlePay = () => {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setPaid(true);
      subscribe();
      setTimeout(() => navigate(params.get('next') || '/tableau-de-bord'), 2800);
    }, 1800);
  };

  const inTrial = trialDaysLeft > 0;

  return (
    <div className="min-h-screen bg-[#EFE7D4] py-16 px-4 flex items-center justify-center">
      <div className="w-full max-w-md">
        {isSubscribed || paid ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={32} className="text-green-600" />
            </div>
            <h1 className="text-xl font-extrabold text-gray-800 mb-2">Abonnement actif</h1>
            <p className="text-gray-500">Merci ! Vous pouvez publier et gérer vos annonces sans limite. Redirection…</p>
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold mb-4 uppercase tracking-widest bg-[#14532D] text-white">
                <Sparkles size={13} /> Espace propriétaire
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-2">
                {inTrial ? `Il vous reste ${trialDaysLeft} jour${trialDaysLeft > 1 ? 's' : ''} d'essai gratuit` : "Votre essai gratuit est terminé"}
              </h1>
              <p className="text-gray-500">
                {inTrial
                  ? `Profitez de l'essai gratuit de ${TRIAL_DAYS} jours, ou abonnez-vous dès maintenant pour continuer sans interruption.`
                  : 'Abonnez-vous pour continuer à publier et gérer vos annonces à Parakou.'}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4">
              <div className="flex items-baseline justify-between mb-1">
                <span className="font-bold text-gray-800">Abonnement propriétaire</span>
                <span className="text-2xl font-extrabold text-[#14532D]">{SUBSCRIPTION_PRICE_FCFA.toLocaleString()} FCFA<span className="text-sm text-gray-400 font-medium">/mois</span></span>
              </div>
              <ul className="space-y-2 mt-4">
                {['Annonces illimitées', 'Contacts clients directs sur WhatsApp', 'Statistiques de vues en temps réel', 'Support prioritaire'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle2 size={15} className="text-[#14532D] shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
              <h2 className="font-bold text-gray-800 flex items-center gap-2"><Smartphone size={17} className="text-[#14532D]" /> Payer par Mobile Money</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Numéro Mobile Money</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" placeholder="+229 97 00 00 00"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D]" />
              </div>
              <button
                onClick={handlePay}
                disabled={!phone || paying}
                className="w-full bg-[#14532D] text-white py-3.5 rounded-xl font-bold hover:bg-[#052e16] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {paying ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <ShieldCheck size={18} />}
                {paying ? 'Paiement en cours...' : `Payer ${SUBSCRIPTION_PRICE_FCFA.toLocaleString()} FCFA`}
              </button>
              <p className="flex items-center gap-1.5 justify-center text-xs text-gray-400">
                <Clock size={12} /> Paiement sécurisé, résiliable à tout moment.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
