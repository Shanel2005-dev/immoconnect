import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, Lock, User, Phone, UserPlus, Home, TrendingUp, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [params] = useSearchParams();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    register();
    setTimeout(() => navigate(params.get('next') || '/publier-annonce'), 1200);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Brand panel */}
      <div className="hidden lg:block relative bg-[#14532D]">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Cath%C3%A9drale_Saints-Pierre-et-Paul_de_Parakou.jpg/1280px-Cath%C3%A9drale_Saints-Pierre-et-Paul_de_Parakou.jpg"
          alt="Parakou"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg,rgba(6,20,12,0.92)0%,rgba(20,83,45,0.75)60%,rgba(6,20,12,0.9)100%)' }} />
        <div className="relative z-10 h-full flex flex-col justify-between p-12 text-white">
          <Link to="/" className="flex items-center gap-2 w-fit">
            <div className="w-9 h-9 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center"><Home size={18} /></div>
            <span className="text-xl font-bold">Immo<span className="text-[#C9BFA5]">Connect</span></span>
          </Link>
          <div>
            <h2 className="text-3xl font-extrabold leading-tight mb-4">Publiez votre bien et touchez des clients à Parakou dès aujourd'hui.</h2>
            <div className="space-y-3 mt-8">
              <div className="flex items-center gap-3 text-white/85"><Users size={18} className="text-[#C9BFA5]" /> Des centaines d'acheteurs et locataires actifs</div>
              <div className="flex items-center gap-3 text-white/85"><TrendingUp size={18} className="text-[#C9BFA5]" /> Suivez les vues de vos annonces en temps réel</div>
            </div>
          </div>
          <p className="text-white/50 text-sm">© 2026 ImmoConnect BJ</p>
        </div>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center px-4 py-12 bg-white">
        <div className="w-full max-w-sm">
          <div className="mb-7">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold mb-4 uppercase tracking-wide bg-[#F3F1E7] text-[#14532D]">
              <Home size={13} /> Espace propriétaire
            </div>
            <h1 className="text-2xl font-extrabold text-gray-800 mb-2">Créer mon compte propriétaire</h1>
            <p className="text-gray-500">L'inscription est réservée aux propriétaires souhaitant publier un bien à Parakou.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} type="text" placeholder="Ex: Fatou Kéïta"
                  className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D]" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" placeholder="vous@exemple.com"
                  className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D]" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone (WhatsApp)</label>
              <div className="relative">
                <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} type="tel" placeholder="+229 97 00 00 00"
                  className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D]" />
              </div>
              <p className="text-xs text-gray-400 mt-1">Les clients intéressés vous contacteront directement sur ce numéro via WhatsApp.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} type="password" placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D]" />
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={!form.email || !form.password || !form.name || !form.phone}
              className="w-full bg-[#14532D] text-white py-3 rounded-xl font-bold hover:bg-[#052e16] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <UserPlus size={18} /> Créer mon compte et publier
            </button>

            {submitted && (
              <div className="bg-[#F3F1E7] text-[#14532D] text-sm font-medium rounded-xl p-3 text-center">
                Compte créé. Redirection vers le formulaire de publication…
              </div>
            )}

            <p className="text-center text-sm text-gray-500 pt-2">
              Déjà un compte ?{' '}
              <Link to={`/login${params.get('next') ? `?next=${params.get('next')}` : ''}`} className="text-[#14532D] font-semibold hover:underline">Se connecter</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
