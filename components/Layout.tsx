
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Calendar, ClipboardList, User, Menu, X, Microscope, Stethoscope, MessageSquare } from 'lucide-react';
import { askMedicalAssistant } from '../services/geminiService';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Accueil', icon: <Search size={20} /> },
    { to: '/search', label: 'Laboratoires', icon: <Microscope size={20} /> },
    { to: '/guide', label: 'Guide Analyses', icon: <ClipboardList size={20} /> },
    { to: '/portal', label: 'Mes Résultats', icon: <Calendar size={20} /> },
    { to: '/doctor', label: 'Espace Pro', icon: <Stethoscope size={20} /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              LN
            </div>
            <span className="text-2xl font-bold font-heading text-blue-900 tracking-tight">Lab<span className="text-emerald-500">Net</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(link.to) 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-blue-600'
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <button className="bg-blue-700 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-800 transition shadow-md">
              Se connecter
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-3 px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}
          <div className="pt-4 border-t">
            <button className="w-full bg-blue-700 text-white px-5 py-3 rounded-xl font-medium">
              Se connecter
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export const Footer = () => (
  <footer className="bg-slate-900 text-white py-12 px-4">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
      <div className="col-span-1 md:col-span-1">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold">LN</div>
          <span className="text-xl font-bold font-heading">LabNet</span>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed">
          Le réseau de référence pour la biologie médicale en Algérie. Trouvez un laboratoire, prenez rendez-vous et accédez à vos résultats en toute sécurité.
        </p>
      </div>
      <div>
        <h4 className="font-bold mb-4">Navigation</h4>
        <ul className="space-y-2 text-slate-400 text-sm">
          <li><Link to="/search" className="hover:text-blue-400">Trouver un labo</Link></li>
          <li><Link to="/guide" className="hover:text-blue-400">Guide des analyses</Link></li>
          <li><Link to="/portal" className="hover:text-blue-400">Espace Patient</Link></li>
          <li><Link to="/doctor" className="hover:text-blue-400">Espace Professionnel</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-4">Informations</h4>
        <ul className="space-y-2 text-slate-400 text-sm">
          <li>Conditions d'utilisation</li>
          <li>Protection des données (CNPD)</li>
          <li>Mentions légales</li>
          <li>Contactez-nous</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-4">Algérie Connectée</h4>
        <p className="text-slate-400 text-sm mb-4">
          Disponible sur Google Play et App Store
        </p>
        <div className="flex flex-col space-y-2">
          <button className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-lg text-sm flex items-center justify-center hover:bg-slate-700 transition">
             App Store
          </button>
          <button className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-lg text-sm flex items-center justify-center hover:bg-slate-700 transition">
             Google Play
          </button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-xs">
      &copy; {new Date().getFullYear()} LabNet Algérie. Tous droits réservés. Plateforme certifiée par le Ministère de la Santé.
    </div>
  </footer>
);

export const MedicalAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setResponse(null);
    const result = await askMedicalAssistant(query);
    setResponse(result || "Une erreur est survenue.");
    setLoading(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-emerald-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 flex items-center justify-center"
        title="Assistant IA Médical"
      >
        <MessageSquare size={28} />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
        </span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-end p-4 bg-black/20 backdrop-blur-sm">
          <div className="bg-white w-full sm:w-[450px] max-h-[80vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom duration-300">
            <div className="bg-blue-700 p-4 flex justify-between items-center text-white">
              <div className="flex items-center space-x-2">
                <div className="bg-white/20 p-2 rounded-lg">
                  <Stethoscope size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm">LabNet Assistant IA</h3>
                  <p className="text-xs text-blue-100">Informations médicales certifiées</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              <div className="bg-blue-50 border border-blue-100 p-3 rounded-xl text-xs text-blue-800 flex space-x-2">
                <span className="font-bold">Note:</span>
                <p>Cet assistant fournit des informations générales. Il ne remplace en aucun cas un diagnostic médical professionnel.</p>
              </div>

              {response && (
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-left duration-300">
                  <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">{response}</p>
                </div>
              )}

              {loading && (
                <div className="flex items-center space-x-2 text-gray-400 animate-pulse">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-xs">L'IA analyse votre demande...</span>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="p-4 bg-white border-t">
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Posez votre question (ex: Préparation NFS...)" 
                  className="flex-1 bg-gray-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button 
                  type="submit"
                  disabled={loading}
                  className="bg-blue-700 text-white p-3 rounded-xl hover:bg-blue-800 transition disabled:opacity-50"
                >
                  <Search size={20} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
