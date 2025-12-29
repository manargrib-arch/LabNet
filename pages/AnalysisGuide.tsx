
import React, { useState, useMemo } from 'react';
import { Search, ClipboardList, Info, ChevronRight, Clock, FlaskConical, AlertCircle } from 'lucide-react';
import { ANALYSES, CATEGORIES } from '../constants';
import { Analysis } from '../types';

export const AnalysisGuide = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedAnalysis, setSelectedAnalysis] = useState<Analysis | null>(null);

  const filteredAnalyses = useMemo(() => {
    return ANALYSES.filter(a => {
      const matchesSearch = a.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            a.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || a.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar List */}
      <div className="w-full md:w-96 bg-white border-r flex flex-col h-screen sticky top-16 z-10">
        <div className="p-6 border-b bg-white">
          <h1 className="text-2xl font-black text-slate-900 font-heading mb-4">Encyclopédie</h1>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Rechercher une analyse..." 
              className="w-full bg-gray-50 border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
            <button 
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${selectedCategory === 'all' ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
            >
              Tout
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${selectedCategory === cat.id ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredAnalyses.map(a => (
            <button 
              key={a.id}
              onClick={() => setSelectedAnalysis(a)}
              className={`w-full text-left p-4 border-b hover:bg-blue-50 transition flex justify-between items-center group ${selectedAnalysis?.id === a.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''}`}
            >
              <div>
                <p className="text-xs font-bold text-gray-400 mb-0.5 tracking-wider uppercase">{a.code}</p>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">{a.name}</h4>
              </div>
              <ChevronRight size={18} className="text-gray-300 group-hover:text-blue-400 transition-colors" />
            </button>
          ))}
          {filteredAnalyses.length === 0 && (
            <div className="p-10 text-center text-gray-400 text-sm">Aucun résultat</div>
          )}
        </div>
      </div>

      {/* Detail View */}
      <div className="flex-1 p-6 md:p-12 overflow-y-auto">
        {selectedAnalysis ? (
          <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-right duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{selectedAnalysis.category}</span>
                  <span className="text-gray-400 font-mono text-sm">{selectedAnalysis.code}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-heading mb-2">{selectedAnalysis.name}</h2>
                <p className="text-xl text-emerald-600 font-arabic font-medium">{selectedAnalysis.nameAr}</p>
              </div>
              <button className="bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-800 transition shadow-xl hover:shadow-blue-200 flex items-center space-x-2">
                <FlaskConical size={20} />
                <span>Trouver un laboratoire</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                  <Clock size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">Délai moyen</h4>
                <p className="text-gray-500 text-sm">{selectedAnalysis.turnaroundTime}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                  <ClipboardList size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">Échantillon</h4>
                <p className="text-gray-500 text-sm">{selectedAnalysis.sampleType}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-4">
                  <Info size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">Préparation</h4>
                <p className="text-gray-500 text-sm">{selectedAnalysis.preparation}</p>
              </div>
            </div>

            <div className="space-y-12">
              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-4 border-l-4 border-blue-600 pl-4">Présentation Générale</h3>
                <p className="text-gray-600 leading-relaxed bg-white p-6 rounded-3xl shadow-sm border border-gray-100">{selectedAnalysis.description}</p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-4 border-l-4 border-blue-600 pl-4">Pourquoi prescrire ?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedAnalysis.indications.map((ind, i) => (
                    <div key={i} className="flex items-center space-x-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <span className="text-gray-700 font-medium text-sm">{ind}</span>
                    </div>
                  ))}
                </div>
              </section>

              <div className="bg-amber-50 border border-amber-200 p-6 rounded-3xl flex space-x-4">
                <AlertCircle className="text-amber-600 flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-amber-900 mb-1">Avertissement</h4>
                  <p className="text-amber-800 text-sm leading-relaxed">
                    Les valeurs normales peuvent varier selon les laboratoires, les techniques utilisées et l'âge/sexe du patient. Seul votre médecin est habilité à interpréter cliniquement ces résultats en fonction de votre état de santé global.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto">
            <div className="bg-blue-100 p-8 rounded-[40px] text-blue-600 mb-8 animate-pulse">
              <MicroscopeIcon size={64} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-4 font-heading tracking-tight">Encyclopédie des Analyses</h2>
            <p className="text-gray-500 leading-relaxed">Sélectionnez une analyse dans la liste de gauche pour découvrir ses caractéristiques, sa préparation et son interprétation médicale.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const MicroscopeIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 1 1-4 0V6a2 2 0 1 1 4 0v6Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>
  </svg>
);
