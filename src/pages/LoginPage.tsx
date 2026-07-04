import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, Lock, LogIn, Home, ShieldCheck, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [params] = useSearchParams();
  const [form, setForm] = useState({ email: '', password: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    login();
    setTimeout(() => navigate(params.get('next') || '/tableau-de-bord'), 1200);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Brand panel */}
      <div className="hidden lg:block relative bg-[#14532D]">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/La_place_Hubert_Maga_20.jpg/1280px-La_place_Hubert_Maga_20.jpg"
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
            <h2 className="text-3xl font-extrabold leading-tight mb-4">Gérez vos annonces depuis votre espace propriétaire.</h2>
            <div className="space-y-3 mt-8">
              <div className="flex items-center gap-3 text-white/85"><ShieldCheck size={18} className="text-[#C9BFA5]" /> Espace sécurisé, sans intermédiaire</div>
              <div className="flex items-center gap-3 text-white/85"><MessageCircle size={18} className="text-[#C9BFA5]" /> Contacts clients directs sur WhatsApp</div>
            </div>
          </div>
          <p className="text-white/50 text-sm">© 2026 ImmoConnect BJ</p>
        </div>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center px-4 py-12 bg-white">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="text-2xl font-extrabold text-gray-800 mb-2">Connexion propriétaire</h1>
            <p className="text-gray-500">Accédez à votre espace pour gérer vos annonces.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" placeholder="vous@exemple.com"
                  className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D]" />
              </div>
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
              disabled={!form.email || !form.password}
              className="w-full bg-[#14532D] text-white py-3 rounded-xl font-bold hover:bg-[#052e16] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <LogIn size={18} /> Se connecter
            </button>

            {submitted && (
              <div className="bg-[#F3F1E7] text-[#14532D] text-sm font-medium rounded-xl p-3 text-center">Connexion réussie. Redirection vers votre tableau de bord…</div>
            )}

            <p className="text-center text-sm text-gray-500 pt-2">
              Pas encore de compte propriétaire ?{' '}
              <Link to={`/register${params.get('next') ? `?next=${params.get('next')}` : ''}`} className="text-[#14532D] font-semibold hover:underline">Créer un compte</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
