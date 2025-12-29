
import React from 'react';
import { Search, Calendar, ClipboardCheck, ArrowRight, ShieldCheck, MapPin, PhoneCall, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ANALYSES, LABORATORIES, MEDICAL_PHOTOS } from '../constants';

export const Home = () => {
  const topAnalyses = ANALYSES.slice(0, 3);
  const topLabs = LABORATORIES.filter(l => l.rating > 4.7).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 py-20 px-4 overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center relative z-10">
          <div className="lg:w-1/2 text-white text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold mb-6 border border-white/20 backdrop-blur-md">
              <TrendingUp size={14} className="text-emerald-400" />
              <span>N°1 de la biologie médicale en Algérie</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black font-heading leading-tight mb-6">
              Votre santé, avec <span className="text-emerald-400">LabNet</span>
            </h1>
            <p className="text-lg lg:text-xl text-blue-100 mb-8 max-w-xl leading-relaxed">
              Trouvez le laboratoire le plus proche, prenez rendez-vous en ligne et consultez vos résultats de manière sécurisée partout en Algérie.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start">
              <Link to="/search" className="bg-emerald-500 text-slate-900 font-bold px-8 py-4 rounded-2xl hover:bg-emerald-400 transition shadow-xl hover:shadow-emerald-500/20 flex items-center justify-center space-x-2">
                <Search size={20} />
                <span>Trouver un Laboratoire</span>
              </Link>
              <Link to="/guide" className="bg-white/10 backdrop-blur-md border border-white/30 text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/20 transition flex items-center justify-center space-x-2">
                <ClipboardCheck size={20} />
                <span>Encyclopédie des Analyses</span>
              </Link>
            </div>
            <div className="mt-10 flex items-center justify-center lg:justify-start space-x-6 text-sm text-blue-200">
               <div className="flex items-center space-x-2">
                 <ShieldCheck size={18} className="text-emerald-400" />
                 <span>Données Chiffrées</span>
               </div>
               <div className="flex items-center space-x-2">
                 <MapPin size={18} className="text-emerald-400" />
                 <span>58 Wilayas</span>
               </div>
            </div>
          </div>
          <div className="lg:w-1/2 mt-12 lg:mt-0 relative">
            <div className="relative z-10 bg-white/5 backdrop-blur-sm p-4 rounded-3xl border border-white/10 shadow-2xl">
              <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800" alt="Biologie Médicale" className="rounded-2xl w-full h-64 lg:h-96 object-cover opacity-90 shadow-2xl" />
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl flex items-center space-x-4 animate-bounce duration-3000">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                  <ClipboardCheck size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">LabNet</p>
                  <p className="text-sm font-bold text-gray-900">Résultats disponibles</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 font-heading">Comment ça marche ?</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Simplifiez votre parcours de soin avec LabNet grâce à nos outils numériques innovants.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-8 rounded-3xl bg-blue-50 border border-blue-100 hover:shadow-lg transition group">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-blue-900">Recherche Géo-localisée</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">Accédez à l'annuaire complet des laboratoires en Algérie. Filtrez par wilaya, commune et type d'analyses disponibles.</p>
              <Link to="/search" className="text-blue-700 font-bold flex items-center space-x-2 hover:translate-x-1 transition">
                <span>Explorer la carte</span>
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-100 hover:shadow-lg transition group">
              <div className="w-16 h-16 bg-emerald-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Calendar size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-emerald-900">Prise de RDV 24h/24</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">Évitez les files d'attente. Sélectionnez votre créneau horaire préféré et recevez une confirmation instantanée par SMS.</p>
              <button className="text-emerald-700 font-bold flex items-center space-x-2 hover:translate-x-1 transition">
                <span>Réserver maintenant</span>
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="p-8 rounded-3xl bg-indigo-50 border border-indigo-100 hover:shadow-lg transition group">
              <div className="w-16 h-16 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-indigo-900">Résultats Sécurisés</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">Consultez, téléchargez et partagez vos résultats d'analyses via un portail sécurisé accessible uniquement avec 2FA.</p>
              <Link to="/portal" className="text-indigo-700 font-bold flex items-center space-x-2 hover:translate-x-1 transition">
                <span>Accéder au portail</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Guide Preview */}
      <section className="py-20 px-4 bg-gray-50 border-y">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4 font-heading">Comprendre vos analyses</h2>
              <p className="text-gray-500">Découvrez notre encyclopédie médicale pour mieux préparer vos examens.</p>
            </div>
            <Link to="/guide" className="mt-6 md:mt-0 text-blue-700 font-bold flex items-center space-x-2 bg-white px-6 py-3 rounded-2xl shadow-sm hover:shadow-md transition">
              <span>Voir tout le guide</span>
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topAnalyses.map(analysis => (
              <div key={analysis.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">{analysis.category}</span>
                  <span className="text-gray-400 text-xs font-mono">{analysis.code}</span>
                </div>
                <h4 className="text-lg font-bold mb-2 text-slate-800">{analysis.name}</h4>
                <p className="text-gray-500 text-sm flex-grow line-clamp-2">{analysis.description}</p>
                <div className="mt-6 pt-4 border-t flex justify-between items-center">
                  <div className="flex items-center text-xs text-emerald-600 font-medium">
                    <Calendar size={14} className="mr-1" />
                    <span>Délai: {analysis.turnaroundTime}</span>
                  </div>
                  <Link to="/guide" className="text-blue-600 hover:text-blue-800 transition">
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Labs */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 font-heading">Laboratoires d'Excellence</h2>
            <p className="text-gray-500">Nos partenaires les mieux notés à travers le pays.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topLabs.map((lab, index) => (
              <div key={lab.id} className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-lg hover:shadow-xl transition flex flex-col">
                <div className="h-48 relative overflow-hidden bg-gray-100">
                  <img src={MEDICAL_PHOTOS[index % MEDICAL_PHOTOS.length]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={lab.name} />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center space-x-1 shadow-sm">
                    <span className="text-yellow-500 font-bold">★</span>
                    <span className="text-xs font-bold text-gray-900">{lab.rating}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 flex space-x-2">
                    {lab.services.includes('Urgence 24h') && (
                      <span className="bg-red-500 text-white px-2 py-0.5 rounded-lg text-[10px] font-bold">URGENCE 24H</span>
                    )}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="text-lg font-bold mb-1 text-slate-900">{lab.name}</h4>
                  <p className="text-emerald-600 font-arabic text-right text-xs mb-3 font-medium">{lab.nameAr}</p>
                  <div className="flex items-center text-xs text-gray-500 mb-4">
                    <MapPin size={14} className="mr-1 text-blue-600" />
                    <span>{lab.commune}, {lab.wilaya}</span>
                  </div>
                  <div className="mt-auto pt-4 border-t flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Tarif moyen</span>
                      <span className="text-sm font-bold text-blue-700">À partir de 800 DZD</span>
                    </div>
                    <Link to="/search" className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 transition">
                      Détails
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Mobile */}
      <section className="bg-blue-700 py-16 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-[40px] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100 rounded-full -mr-16 -mt-16 opacity-50"></div>
          <div className="relative z-10 md:w-2/3 mb-8 md:mb-0">
            <h2 className="text-3xl font-black text-blue-900 mb-4 font-heading">L'app LabNet est disponible !</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">Simplifiez votre gestion de santé au quotidien avec LabNet. Téléchargement gratuit sur Android et iOS.</p>
            <div className="flex flex-wrap gap-4">
               <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl flex items-center space-x-3 hover:bg-slate-800 transition">
                 <PhoneCall size={20} />
                 <div className="text-left">
                   <p className="text-[10px] uppercase opacity-60">Get it on</p>
                   <p className="text-sm font-bold">Google Play</p>
                 </div>
               </button>
               <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl flex items-center space-x-3 hover:bg-slate-800 transition">
                 <PhoneCall size={20} />
                 <div className="text-left">
                   <p className="text-[10px] uppercase opacity-60">Download on the</p>
                   <p className="text-sm font-bold">App Store</p>
                 </div>
               </button>
            </div>
          </div>
          <div className="relative md:w-1/3 flex justify-center">
            <div className="w-48 h-64 bg-gray-100 rounded-3xl border-4 border-slate-900 shadow-xl overflow-hidden relative">
               <div className="bg-blue-600 h-6 w-1/2 mx-auto mt-2 rounded-full"></div>
               <div className="p-4 space-y-3">
                 <div className="w-full h-8 bg-blue-100 rounded-lg"></div>
                 <div className="w-full h-24 bg-gray-200 rounded-lg"></div>
                 <div className="grid grid-cols-2 gap-2">
                   <div className="h-8 bg-emerald-100 rounded-lg"></div>
                   <div className="h-8 bg-indigo-100 rounded-lg"></div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
