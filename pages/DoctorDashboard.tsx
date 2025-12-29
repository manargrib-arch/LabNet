
import React from 'react';
import { Users, FilePlus, Bell, MessageSquare, TrendingUp, Search, Calendar, ChevronRight } from 'lucide-react';

export const DoctorDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <div className="w-20 lg:w-64 bg-white border-r hidden md:flex flex-col sticky top-16 h-[calc(100vh-64px)] overflow-hidden">
        <div className="p-6 space-y-2">
          {[
            { label: 'Vue d\'ensemble', icon: <TrendingUp size={20} />, active: true },
            { label: 'Mes Patients', icon: <Users size={20} /> },
            { label: 'Nouvelle Ordonnance', icon: <FilePlus size={20} /> },
            { label: 'Notifications', icon: <Bell size={20} />, badge: 3 },
            { label: 'Messages Labos', icon: <MessageSquare size={20} />, badge: 1 },
          ].map((item, i) => (
            <button 
              key={i} 
              className={`w-full flex items-center space-x-3 p-3 rounded-2xl text-sm font-bold transition ${item.active ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <div className="flex-shrink-0">{item.icon}</div>
              <span className="hidden lg:block flex-1 text-left">{item.label}</span>
              {item.badge && <span className="hidden lg:block bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">{item.badge}</span>}
            </button>
          ))}
        </div>
        <div className="mt-auto p-6 border-t bg-gray-50">
           <div className="hidden lg:flex items-center space-x-3">
             <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold">DR</div>
             <div>
               <p className="text-xs font-bold text-slate-800">Dr. Nadia K.</p>
               <p className="text-[10px] text-gray-400">Cardiologue</p>
             </div>
           </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10 space-y-10 overflow-y-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl font-black text-slate-900 font-heading mb-1">Espace Professionnel</h1>
            <p className="text-gray-500">Bienvenue, Dr. Nadia. Vous avez 3 nouveaux résultats à valider aujourd'hui.</p>
          </div>
          <button className="bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg hover:bg-emerald-700 transition flex items-center space-x-2">
            <FilePlus size={20} />
            <span>Créer une Ordonnance Numérique</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Patients Actifs', value: '1,248', color: 'bg-blue-50 text-blue-700' },
            { label: 'Analyses en Cours', value: '42', color: 'bg-amber-50 text-amber-700' },
            { label: 'Alertes Critiques', value: '03', color: 'bg-red-50 text-red-700' },
            { label: 'Réseau Labos', value: '12', color: 'bg-emerald-50 text-emerald-700' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className={`text-3xl font-black ${stat.color.split(' ')[1]}`}>{stat.value}</p>
              <div className="mt-4 flex items-center text-[10px] text-emerald-600 font-bold">
                 <TrendingUp size={12} className="mr-1" />
                 <span>+12% vs mois dernier</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Patient Feed */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
               <h3 className="text-xl font-bold text-slate-900">Activité Récente des Patients</h3>
               <div className="relative">
                 <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                 <input type="text" placeholder="Chercher un patient..." className="bg-white border border-gray-100 rounded-xl py-2 pl-9 pr-4 text-xs focus:ring-2 focus:ring-blue-500 outline-none shadow-sm" />
               </div>
            </div>

            <div className="bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Patient</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Analyses</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[
                    { name: 'Amine Belkaid', age: '34 ans', tests: 'Bilan Rénal, NFS', status: 'Reçu', color: 'text-emerald-600 bg-emerald-50' },
                    { name: 'Khadidja Merad', age: '52 ans', tests: 'HbA1c, Profil Lipidique', status: 'Urgent', color: 'text-red-600 bg-red-50' },
                    { name: 'Yacine Brahimi', age: '28 ans', tests: 'Sérologie VIH', status: 'Attente', color: 'text-amber-600 bg-amber-50' },
                    { name: 'Sonia Tahiri', age: '45 ans', tests: 'TSH, Vitamine D', status: 'Reçu', color: 'text-emerald-600 bg-emerald-50' },
                  ].map((p, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4">
                        <div className="font-bold text-sm text-slate-800">{p.name}</div>
                        <div className="text-[10px] text-gray-400">{p.age}</div>
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-600 font-medium">{p.tests}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${p.color}`}>{p.status}</span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-blue-600 hover:text-blue-800 transition">
                          <ChevronRight size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-4 bg-gray-50 text-center">
                 <button className="text-blue-700 font-bold text-xs hover:underline">Voir toute la liste</button>
              </div>
            </div>
          </div>

          {/* Appointments / Lab Network */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900">Labos Partenaires</h3>
            <div className="space-y-4">
              {[
                { name: 'Lab Amari (Hydra)', activity: 'Dernier upload il y a 2h', icon: <MicroscopeIcon size={20} /> },
                { name: 'Bio-Health (Oran)', activity: 'Résultats en attente (4)', icon: <MicroscopeIcon size={20} /> },
                { name: 'Constantine-Est', activity: 'Communication ouverte', icon: <MicroscopeIcon size={20} /> },
              ].map((lab, i) => (
                <div key={i} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                    {lab.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{lab.name}</h4>
                    <p className="text-[10px] text-gray-400">{lab.activity}</p>
                  </div>
                  <button className="ml-auto text-gray-300 hover:text-blue-600 transition">
                    <MessageSquare size={18} />
                  </button>
                </div>
              ))}
            </div>
            
            <div className="bg-indigo-700 p-8 rounded-[32px] text-white shadow-xl">
               <Calendar size={32} className="mb-6 opacity-40" />
               <h4 className="text-lg font-bold mb-2">Webinaire Professionnel</h4>
               <p className="text-xs opacity-80 mb-6 leading-relaxed">Sujet: Nouvelles recommandations pour le diagnostic biologique du Diabète de Type 2.</p>
               <button className="bg-white text-indigo-700 px-6 py-3 rounded-2xl text-xs font-bold w-full hover:bg-indigo-50 transition">S'inscrire</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MicroscopeIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 1 1-4 0V6a2 2 0 1 1 4 0v6Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>
  </svg>
);
