import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Menu, X, LayoutDashboard, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/listings', label: 'Annonces' },
  { to: '/estimation', label: 'Estimation' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
];

const FOCUS_RING = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]/40 focus-visible:ring-offset-1';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className={`flex items-center gap-2 rounded-md px-1 -mx-1 transition-opacity hover:opacity-80 ${FOCUS_RING}`}>
          <div className="w-9 h-9 rounded-lg bg-[#14532D] flex items-center justify-center">
            <Home className="text-white" size={18} />
          </div>
          <span className="text-xl font-bold text-gray-800">Immo<span className="text-[#8B7D65]">Connect</span></span>
        </Link>
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to}
              className={`font-medium px-3 py-2 rounded-lg transition-colors ${FOCUS_RING} ${location.pathname === l.to ? 'text-[#14532D] bg-[#EFE7D4]/70' : 'text-gray-600 hover:text-[#14532D] hover:bg-gray-50'}`}>
              {l.label}
            </Link>
          ))}
          {isLoggedIn ? (
            <>
              <Link to="/tableau-de-bord"
                className={`flex items-center gap-1.5 border-2 border-[#14532D] text-[#14532D] px-4 py-1.5 rounded-lg font-medium ml-2 transition-colors hover:bg-[#14532D] hover:text-white ${FOCUS_RING}`}>
                <LayoutDashboard size={16} /> Tableau de bord
              </Link>
              <button onClick={handleLogout}
                className={`flex items-center gap-1.5 text-gray-500 font-medium px-3 py-2 rounded-lg transition-colors hover:text-[#14532D] hover:bg-gray-50 ${FOCUS_RING}`}>
                <LogOut size={16} /> Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link to="/login"
                className={`font-medium px-3 py-2 rounded-lg transition-colors ${FOCUS_RING} ${location.pathname === '/login' ? 'text-[#14532D] bg-[#EFE7D4]/70' : 'text-gray-600 hover:text-[#14532D] hover:bg-gray-50'}`}>
                Se connecter
              </Link>
              <Link to="/register?next=/publier-annonce"
                className={`bg-[#14532D] text-white px-4 py-2 rounded-lg font-medium ml-1 transition-colors hover:bg-[#052e16] ${FOCUS_RING}`}>
                S'inscrire
              </Link>
            </>
          )}
        </div>
        <button
          className={`md:hidden p-2 rounded-lg text-gray-700 transition-colors hover:bg-gray-100 ${FOCUS_RING}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t px-4 py-4 flex flex-col gap-1">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
              className={`text-gray-700 font-medium px-3 py-2.5 rounded-lg transition-colors hover:bg-gray-50 hover:text-[#14532D] ${FOCUS_RING}`}>
              {l.label}
            </Link>
          ))}
          {isLoggedIn ? (
            <>
              <Link to="/tableau-de-bord" onClick={() => setOpen(false)}
                className={`flex items-center gap-1.5 text-[#14532D] font-medium px-3 py-2.5 rounded-lg transition-colors hover:bg-[#EFE7D4]/70 ${FOCUS_RING}`}>
                <LayoutDashboard size={16} /> Tableau de bord
              </Link>
              <button onClick={handleLogout}
                className={`flex items-center gap-1.5 text-gray-500 font-medium text-left px-3 py-2.5 rounded-lg transition-colors hover:bg-gray-50 hover:text-[#14532D] ${FOCUS_RING}`}>
                <LogOut size={16} /> Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)}
                className={`text-gray-700 font-medium px-3 py-2.5 rounded-lg transition-colors hover:bg-gray-50 hover:text-[#14532D] ${FOCUS_RING}`}>
                Se connecter
              </Link>
              <Link to="/register?next=/publier-annonce" onClick={() => setOpen(false)}
                className={`bg-[#14532D] text-white px-4 py-2.5 rounded-lg font-medium text-center transition-colors hover:bg-[#052e16] ${FOCUS_RING}`}>
                S'inscrire
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
