
import React, { useState } from 'react';
import { Lock, FileText, Download, Share2, Calendar, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MOCK_HISTORY = [
  { date: 'Jan 2024', value: 0.95 },
  { date: 'Fév 2024', value: 1.05 },
  { date: 'Mar 2024', value: 0.88 },
  { date: 'Avr 2024', value: 1.25 },
  { date: 'Mai 2024', value: 1.10 },
  { date: 'Juin 2024', value: 0.98 },
];

export const PatientPortal = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === '1234') setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-blue-900 flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-[40px] p-10 shadow-2xl text-center">
          <div className="w-20 h-20 bg-blue-100 text-blue-700 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <Lock size={40} />
          </div>
          <h1 className="text-2xl font-black text-slate-900 font-heading mb-2">Accès Sécurisé</h1>
          <p className="text-gray-500 mb-8">Veuillez entrer votre code d'accès personnel pour consulter vos résultats médicaux.</p>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="flex justify-center space-x-4">
              <input 
                type="password" 
                maxLength={4} 
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 text-center text-3xl font-bold tracking-[1em] focus:border-blue-500 focus:ring-0 outline-none"
                placeholder="••••"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
              />
            </div>
            <button className="w-full bg-blue-700 text-white font-bold py-4 rounded-2xl hover:bg-blue-800 transition shadow-xl">
              Déverrouiller
            </button>
          </form>
          <p className="mt-8 text-xs text-gray-400">
            Utilisez le code par défaut <span className="font-bold">1234</span> pour la démo.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 font-heading mb-2">Espace Patient</h1>
            <p className="text-gray-500 flex items-center"><CheckCircle2 size={16} className="text-emerald-500 mr-2" /> Connecté en toute sécurité - Ahmed B.</p>
          </div>
          <div className="flex space-x-3">
             <button className="bg-white text-gray-700 px-5 py-3 rounded-2xl font-bold border border-gray-100 shadow-sm flex items-center space-x-2">
               <Share2 size={18} />
               <span>Partager mon dossier</span>
             </button>
             <button onClick={() => setIsAuthenticated(false)} className="bg-red-50 text-red-600 px-5 py-3 rounded-2xl font-bold hover:bg-red-100 transition">
               Déconnexion
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stats & Alerts */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-700 to-indigo-800 p-8 rounded-[32px] text-white shadow-xl relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>
                <div className="flex justify-between items-start relative z-10 mb-6">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
                    <TrendingUp size={24} />
                  </div>
                  <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded-lg">Stable</span>
                </div>
                <h4 className="text-sm opacity-80 uppercase font-bold tracking-wider mb-1">Glycémie (HbA1c)</h4>
                <div className="flex items-baseline space-x-2">
                  <span className="text-4xl font-black">5.8</span>
                  <span className="text-lg opacity-80">%</span>
                </div>
                <p className="text-xs mt-4 opacity-70">Dernière mise à jour: 12 Juin 2024</p>
              </div>

              <div className="bg-emerald-600 p-8 rounded-[32px] text-white shadow-xl relative overflow-hidden">
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full"></div>
                <div className="flex justify-between items-start relative z-10 mb-6">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
                    <CheckCircle2 size={24} />
                  </div>
                  <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded-lg">Normal</span>
                </div>
                <h4 className="text-sm opacity-80 uppercase font-bold tracking-wider mb-1">Cholestérol Total</h4>
                <div className="flex items-baseline space-x-2">
                  <span className="text-4xl font-black">1.82</span>
                  <span className="text-lg opacity-80">g/L</span>
                </div>
                <p className="text-xs mt-4 opacity-70">Dernière mise à jour: 12 Juin 2024</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-8 text-slate-800 flex items-center">
                <TrendingUp size={24} className="text-blue-600 mr-2" />
                Évolution de vos marqueurs
              </h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MOCK_HISTORY}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1e40af" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#1e40af" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                    />
                    <Area type="monotone" dataKey="value" stroke="#1e40af" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Results List */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800">Derniers Résultats</h3>
            {[
              { id: 1, lab: 'Lab Amari (Hydra)', test: 'Bilan Lipidique + Glycémie', date: '12 Juin 2024', status: 'normal' },
              { id: 2, lab: 'Bio-Elite (Alger)', test: 'NFS + Groupe Sanguin', date: '28 Mai 2024', status: 'alert' },
              { id: 3, lab: 'Lab Amari (Hydra)', test: 'Hormonologie TSH', date: '05 Jan 2024', status: 'normal' },
            ].map(item => (
              <div key={item.id} className="bg-white p-5 rounded-[32px] shadow-sm border border-gray-100 group hover:shadow-md transition">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-2 rounded-xl ${item.status === 'alert' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
                    {item.status === 'alert' ? <AlertTriangle size={20} /> : <FileText size={20} />}
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.date}</span>
                </div>
                <h4 className="font-bold text-slate-800 mb-1 group-hover:text-blue-700 transition">{item.test}</h4>
                <p className="text-xs text-gray-500 mb-6">{item.lab}</p>
                <div className="flex space-x-2">
                  <button className="flex-1 bg-gray-50 text-gray-700 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 hover:bg-gray-100 transition">
                    <Download size={14} />
                    <span>PDF</span>
                  </button>
                  <button className="flex-1 bg-blue-50 text-blue-700 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 hover:bg-blue-600 hover:text-white transition">
                    <span>Détails</span>
                  </button>
                </div>
              </div>
            ))}
            <button className="w-full py-4 text-blue-700 font-bold text-sm bg-white rounded-2xl border-2 border-dashed border-blue-100 hover:border-blue-300 transition">
              Voir tout l'historique
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
