
import React, { useState, useMemo } from 'react';
import { Search, MapPin, Star, Filter, ArrowRight, Grid, List as ListIcon } from 'lucide-react';
import { WILAYAS, LABORATORIES, CATEGORIES, MEDICAL_PHOTOS } from '../constants';
import { Laboratory } from '../types';

const LabCard: React.FC<{ lab: Laboratory, viewMode: 'grid' | 'list', photo: string }> = ({ lab, viewMode, photo }) => {
  if (viewMode === 'list') {
    return (
      <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col md:flex-row items-center gap-6">
        <div className="w-24 h-24 bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0">
          <img src={photo} className="w-full h-full object-cover shadow-sm" alt={lab.name} />
        </div>
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
            <h3 className="text-lg font-bold text-slate-900">{lab.name}</h3>
            <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase w-fit mx-auto md:mx-0">{lab.wilaya}</span>
          </div>
          <p className="text-emerald-600 font-arabic text-sm mb-2">{lab.nameAr}</p>
          <div className="flex items-center justify-center md:justify-start space-x-4 text-xs text-gray-500">
            <span className="flex items-center"><MapPin size={14} className="mr-1" /> {lab.commune}</span>
            <span className="flex items-center"><Star size={14} className="mr-1 text-yellow-500 fill-yellow-500" /> {lab.rating} ({lab.reviewCount} avis)</span>
          </div>
        </div>
        <div className="flex flex-col space-y-2 w-full md:w-auto">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-blue-700 transition shadow-lg hover:shadow-blue-200">
            Réserver
          </button>
          <button className="text-blue-600 px-6 py-3 rounded-2xl font-bold text-sm hover:bg-blue-50 transition border border-blue-100">
            Détails
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full">
      <div className="relative h-44 overflow-hidden bg-gray-100">
        <img src={photo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={lab.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-full flex items-center space-x-1 shadow-md">
          <Star size={12} className="text-yellow-500 fill-yellow-500" />
          <span className="text-[10px] font-bold text-gray-900">{lab.rating}</span>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-base font-bold text-slate-900 mb-1 leading-tight group-hover:text-blue-700 transition-colors">{lab.name}</h3>
        <p className="text-emerald-600 font-arabic text-[10px] mb-3">{lab.nameAr}</p>
        <div className="flex items-center text-xs text-gray-500 mb-4">
          <MapPin size={14} className="mr-1 text-blue-600" />
          <span>{lab.commune}, {lab.wilaya}</span>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {lab.specialties.slice(0, 2).map(spec => (
            <span key={spec} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-lg text-[9px] font-bold uppercase">{spec}</span>
          ))}
          {lab.specialties.length > 2 && <span className="text-[9px] text-gray-400 font-bold">+{lab.specialties.length - 2}</span>}
        </div>

        <div className="mt-auto pt-4 border-t flex items-center justify-between">
           <div className="flex flex-col">
             <span className="text-[9px] text-gray-400 uppercase font-bold tracking-tight">À partir de</span>
             <span className="text-sm font-bold text-blue-800">800 DZD</span>
           </div>
           <button className="bg-blue-50 text-blue-700 p-3 rounded-2xl hover:bg-blue-700 hover:text-white transition shadow-sm">
             <ArrowRight size={18} />
           </button>
        </div>
      </div>
    </div>
  );
};

export const LabSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWilaya, setSelectedWilaya] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredLabs = useMemo(() => {
    return LABORATORIES.filter(lab => {
      const matchesSearch = lab.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            lab.commune.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesWilaya = selectedWilaya === '' || lab.wilaya === selectedWilaya;
      const matchesCategory = selectedCategory === '' || lab.specialties.includes(selectedCategory as any);
      return matchesSearch && matchesWilaya && matchesCategory;
    });
  }, [searchTerm, selectedWilaya, selectedCategory]);

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl font-black text-slate-900 font-heading mb-2">Trouver un Laboratoire</h1>
          <p className="text-gray-500">Explorez plus de 200 laboratoires certifiés à travers les 58 wilayas d'Algérie sur LabNet.</p>
        </div>

        {/* Search & Filters */}
        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Nom du labo, commune ou quartier..." 
                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <select 
                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 outline-none text-sm appearance-none"
                value={selectedWilaya}
                onChange={(e) => setSelectedWilaya(e.target.value)}
              >
                <option value="">Toutes les Wilayas</option>
                {WILAYAS.map(w => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <select 
                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 outline-none text-sm appearance-none"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">Spécialité (Toutes)</option>
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Results Info & View Toggle */}
        <div className="flex justify-between items-center mb-6 px-4">
          <p className="text-gray-600 text-sm font-medium">
            <span className="text-blue-700 font-bold">{filteredLabs.length}</span> laboratoires trouvés
          </p>
          <div className="flex space-x-2 bg-white p-1 rounded-xl shadow-sm border border-gray-100">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition ${viewMode === 'grid' ? 'bg-blue-100 text-blue-700' : 'text-gray-400 hover:bg-gray-50'}`}
            >
              <Grid size={20} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition ${viewMode === 'list' ? 'bg-blue-100 text-blue-700' : 'text-gray-400 hover:bg-gray-50'}`}
            >
              <ListIcon size={20} />
            </button>
          </div>
        </div>

        {/* Lab Grid/List */}
        <div className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" : "space-y-4"}>
          {filteredLabs.map((lab, index) => (
            <LabCard 
              key={lab.id} 
              lab={lab} 
              viewMode={viewMode} 
              photo={MEDICAL_PHOTOS[index % MEDICAL_PHOTOS.length]} 
            />
          ))}
          {filteredLabs.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun laboratoire trouvé</h3>
              <p className="text-gray-500">Essayez de modifier vos filtres ou votre terme de recherche sur LabNet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
