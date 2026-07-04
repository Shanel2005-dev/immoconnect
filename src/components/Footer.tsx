import { Link } from 'react-router-dom';
import { Home, Phone, Mail, MapPin, Heart } from 'lucide-react';

const PRIMARY = '#14532D';
const ACCENT = '#C9BFA5';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: PRIMARY }}>
              <Home size={16} className="text-white" />
            </div>
            <span className="text-white font-extrabold text-base">Immo<span style={{ color: ACCENT }}>Connect</span></span>
          </div>
          <p className="text-sm leading-relaxed">La référence de l'immobilier à Parakou. Achat, location et estimation de biens immobiliers en ligne.</p>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Trouver</h4>
          <ul className="space-y-2 text-sm">
            {[{ to: '/listings', l: 'Toutes les annonces' }, { to: '/listings', l: 'Maisons à vendre' }, { to: '/listings', l: 'Appartements à louer' }, { to: '/estimation', l: 'Estimer un bien' }, { to: '/a-propos', l: 'À propos' }].map(({ to, l }) => (
              <li key={l}><Link to={to} className="hover:text-white transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Quartiers</h4>
          <ul className="space-y-2 text-sm">
            {['Titirou', 'Guéma', 'Banikanni', 'Zongo', 'Albarika'].map((c) => (
              <li key={c}><Link to="/listings" className="hover:text-white transition-colors">{c}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
            <Link to="/contact" className="hover:text-[#C9BFA5] transition-colors">Contact</Link>
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0" style={{ color: ACCENT }} /><span>Parakou, Bénin</span></li>
            <li className="flex items-center gap-2"><Phone size={14} style={{ color: ACCENT }} /><a href="tel:+22923610400" className="hover:text-white transition-colors">+229 23 61 04 00</a></li>
            <li className="flex items-center gap-2"><Mail size={14} style={{ color: ACCENT }} /><a href="mailto:contact@immoconnect.bj" className="hover:text-white transition-colors">contact@immoconnect.bj</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs">
          <p>© 2026 ImmoConnect BJ. Tous droits réservés. · <Link to="/admin" className="hover:text-white transition-colors">Espace admin</Link></p>
          <p className="flex items-center gap-1">Fait avec <Heart size={10} fill={ACCENT} style={{ color: ACCENT }} /> au Bénin</p>
        </div>
      </div>
    </footer>
  );
}
