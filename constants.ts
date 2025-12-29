
import { Analysis, Laboratory, AnalysisCategory } from './types';

export const WILAYAS = [
  "Adrar", "Chlef", "Laghouat", "Oum El Bouaghi", "Batna", "Béjaïa", "Biskra", "Béchar", "Blida", "Bouira",
  "Tamanrasset", "Tébessa", "Tlemcen", "Tiaret", "Tizi Ouzou", "Alger", "Djelfa", "Jijel", "Sétif", "Saïda",
  "Skikda", "Sidi Bel Abbès", "Anaba", "Guelma", "Constantine", "Médéa", "Mostaganem", "M'Sila", "Mascara", "Ouargla",
  "Oran", "El Bayadh", "Illizi", "Bordj Bou Arreridj", "Boumerdès", "El Tarf", "Tindouf", "Tissemsilt", "El Oued", "Khenchela",
  "Souk Ahras", "Tipaza", "Mila", "Aïn Defla", "Naâma", "Aïn Témouchent", "Ghardaïa", "Relizane", "Timimoun", "Bordj Badji Mokhtar",
  "Ouled Djellal", "Béni Abbès", "In Salah", "In Guezzam", "Touggourt", "Djanet", "El M'Ghair", "El Meniaa"
];

export const CATEGORIES: { id: AnalysisCategory; label: string }[] = [
  { id: 'hematologie', label: 'Hématologie' },
  { id: 'biochimie', label: 'Biochimie' },
  { id: 'microbiologie', label: 'Microbiologie' },
  { id: 'immunologie', label: 'Immunologie' },
  { id: 'hormonologie', label: 'Hormonologie' },
  { id: 'genetique', label: 'Génétique' },
];

export const MEDICAL_PHOTOS = [
  "https://images.unsplash.com/photo-1579152276506-5d5efc1c3a8c?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1581093458791-9f3c3250bb8b?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1579165466541-70e214aee8e5?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1614935151651-0bea6508db6b?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1511174511562-5f7f18b854f2?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800"
];

export const ANALYSES: Analysis[] = [
  // Hematology
  { id: 'h1', code: 'NFS', name: 'Numération Formule Sanguine', nameAr: 'العد الدموي الشامل', category: 'hematologie', description: 'Examen de base pour évaluer les cellules sanguines.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Anémie', 'Infection'], popularity: 98, keywords: ['sang', 'fer', 'hémoglobine'] },
  { id: 'h2', code: 'GS', name: 'Groupe Sanguin & Rhésus', nameAr: 'فصيلة الدم', category: 'hematologie', description: 'Détermination du groupe sanguin (ABO) et du facteur Rhésus.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Transfusion', 'Grossesse'], popularity: 90, keywords: ['rhésus', 'abo'] },
  { id: 'h3', code: 'VS', name: 'Vitesse de Sédimentation', nameAr: 'سرعة الترسيب', category: 'hematologie', description: 'Mesure la vitesse à laquelle les globules rouges tombent au fond d\'un tube.', preparation: 'A jeun recommandé', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Inflammation'], popularity: 85, keywords: ['inflammation', 'rhumatisme'] },
  { id: 'h4', code: 'TP', name: 'Taux de Prothrombine', nameAr: 'وقت البروثرومبين', category: 'hematologie', description: 'Évaluation de la coagulation sanguine.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Coagulation', 'Traitement anticoagulant'], popularity: 82, keywords: ['coagulation', 'inr'] },
  { id: 'h5', code: 'FRO', name: 'Frottis Sanguin', nameAr: 'لطخة دموية', category: 'hematologie', description: 'Examen microscopique des cellules du sang.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '48h', indications: ['Anomalies cellulaires'], popularity: 60, keywords: ['microscope'] },
  { id: 'h6', code: 'RET', name: 'Réticulocytes', nameAr: 'الخلايا الشبكية', category: 'hematologie', description: 'Évaluation de la production de globules rouges par la moelle osseuse.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Anémie régénérative'], popularity: 55, keywords: ['moelle'] },

  // Biochemistry
  { id: 'b1', code: 'GLY', name: 'Glycémie à jeun', nameAr: 'سكر الدم', category: 'biochimie', description: 'Mesure du taux de sucre dans le sang.', preparation: 'A jeun (8-12h)', sampleType: 'Sang veineux', turnaroundTime: '12h', indications: ['Diabète'], popularity: 99, keywords: ['sucre', 'diabète'] },
  { id: 'b2', code: 'HBA', name: 'Hémoglobine Glyquée (HbA1c)', nameAr: 'السكر التراكمي', category: 'biochimie', description: 'Reflet de la glycémie moyenne sur les 3 derniers mois.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Suivi diabète'], popularity: 95, keywords: ['diabète', 'suivi'] },
  { id: 'b3', code: 'LIP', name: 'Bilan Lipidique (Cholestérol/TG)', nameAr: 'تحليل الدهون', category: 'biochimie', description: 'Mesure du cholestérol total, HDL, LDL et triglycérides.', preparation: 'A jeun (12h)', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Risque cardiovasculaire'], popularity: 92, keywords: ['graisse', 'cœur'] },
  { id: 'b4', code: 'URE', name: 'Urée Sanguine', nameAr: 'البولة الدموية', category: 'biochimie', description: 'Évaluation de la fonction rénale.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Rein'], popularity: 88, keywords: ['rein', 'déchets'] },
  { id: 'b5', code: 'CRE', name: 'Créatinine Sanguine', nameAr: 'الكرياتينين', category: 'biochimie', description: 'Indicateur précis de la filtration rénale.', preparation: 'Éviter effort physique intense', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Insuffisance rénale'], popularity: 90, keywords: ['rein', 'clairance'] },
  { id: 'b6', code: 'TRA', name: 'Transaminases (ASAT/ALAT)', nameAr: 'أنزيمات الكبد', category: 'biochimie', description: 'Évaluation de la fonction hépatique.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Foie', 'Hépatite'], popularity: 85, keywords: ['foie', 'hépatite'] },
  { id: 'b7', code: 'CRP', name: 'Protéine C-Réactive', nameAr: 'البروتين التفاعلي C', category: 'biochimie', description: 'Marqueur sensible de l\'inflammation.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '12h', indications: ['Infection', 'Inflammation'], popularity: 94, keywords: ['inflammation', 'infection'] },
  { id: 'b8', code: 'ACI', name: 'Acide Urique', nameAr: 'حمض البول', category: 'biochimie', description: 'Mesure du taux d\'acide urique.', preparation: 'A jeun recommandé', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Goutte', 'Calculs rénaux'], popularity: 78, keywords: ['goutte', 'articulation'] },
  { id: 'b9', code: 'ION', name: 'Ionogramme Sanguin', nameAr: 'مخطط الأيونات', category: 'biochimie', description: 'Dosage du Sodium, Potassium et Chlore.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Équilibre hydrique', 'HTA'], popularity: 80, keywords: ['sel', 'potassium'] },

  // Microbiology
  { id: 'm1', code: 'ECBU', name: 'ECBU', nameAr: 'فحص البول المخبري', category: 'microbiologie', description: 'Examen Cytobactériologique des Urines.', preparation: 'Toilette locale rigoureuse', sampleType: 'Urine', turnaroundTime: '48-72h', indications: ['Infection urinaire'], popularity: 96, keywords: ['pipi', 'infection'] },
  { id: 'm2', code: 'COP', name: 'Coproculture', nameAr: 'فحص البراز', category: 'microbiologie', description: 'Recherche de bactéries pathogènes dans les selles.', preparation: 'Récipient stérile', sampleType: 'Selles', turnaroundTime: '3-5 jours', indications: ['Diarrhée', 'Intoxication'], popularity: 75, keywords: ['bactérie', 'estomac'] },
  { id: 'm3', code: 'GOR', name: 'Prélèvement de Gorge', nameAr: 'مسحة الحلق', category: 'microbiologie', description: 'Recherche d\'angine bactérienne.', preparation: 'A jeun recommandé', sampleType: 'Écouvillon gorge', turnaroundTime: '48h', indications: ['Angine'], popularity: 70, keywords: ['gorge', 'strepto'] },
  { id: 'm4', code: 'ANT', name: 'Antibiogramme', nameAr: 'اختبار الحساسية للمضادات', category: 'microbiologie', description: 'Test de sensibilité des bactéries aux antibiotiques.', preparation: 'Dépend du prélèvement', sampleType: 'Variable', turnaroundTime: '24-48h après culture', indications: ['Choix antibiotique'], popularity: 88, keywords: ['antibiotique', 'résistance'] },
  { id: 'm5', code: 'TUB', name: 'BK (Tuberculose)', nameAr: 'فحص السل', category: 'microbiologie', description: 'Recherche du bacille de Koch.', preparation: 'Crachats du matin', sampleType: 'Expectoration', turnaroundTime: 'Variable', indications: ['Tuberculose'], popularity: 65, keywords: ['poumon', 'toux'] },

  // Immunology & Others
  { id: 'i1', code: 'TSH', name: 'TSH ultra-sensible', nameAr: 'هرمون الغدة الدرقية', category: 'hormonologie', description: 'Évaluation de la fonction thyroïdienne.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Thyroïde'], popularity: 93, keywords: ['goitre', 'métabolisme'] },
  { id: 'i2', code: 'VITD', name: 'Vitamine D (25-OH)', nameAr: 'فيتامين د', category: 'hormonologie', description: 'Dosage de la réserve en Vitamine D.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '48h', indications: ['Carence', 'Ostéoporose'], popularity: 97, keywords: ['soleil', 'os'] },
  { id: 'i3', code: 'PSA', name: 'PSA Total', nameAr: 'مستضد البروستاتا', category: 'hormonologie', description: 'Dépistage des pathologies de la prostate.', preparation: 'Éviter rapport sexuel/vélo 48h avant', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Prostate'], popularity: 84, keywords: ['homme', 'cancer'] },
  { id: 'i4', code: 'VIH', name: 'Sérologie VIH', nameAr: 'تحليل السيدا', category: 'immunologie', description: 'Recherche d\'anticorps anti-VIH.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Dépistage'], popularity: 80, keywords: ['sida', 'mst'] },
  { id: 'i5', code: 'HEPB', name: 'Hépatite B (Ag HBs)', nameAr: 'التهاب الكبد ب', category: 'immunologie', description: 'Dépistage de l\'hépatite B.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Dépistage', 'Vaccin'], popularity: 82, keywords: ['foie', 'jaunisse'] },
  { id: 'i6', code: 'FER', name: 'Ferritine', nameAr: 'مخزون الحديد', category: 'biochimie', description: 'Mesure des réserves de fer dans l\'organisme.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '24h', indications: ['Anémie', 'Fatigue'], popularity: 89, keywords: ['fer', 'fatigue'] },
  { id: 'i7', code: 'B12', name: 'Vitamine B12', nameAr: 'فيتامين ب12', category: 'hormonologie', description: 'Dosage de la vitamine B12.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '48h', indications: ['Anémie macrocytaire', 'Neuropathie'], popularity: 76, keywords: ['nerfs', 'mémoire'] },
  { id: 'i8', code: 'FOL', name: 'Folates (Vitamine B9)', nameAr: 'حمض الفوليك', category: 'hormonologie', description: 'Dosage des folates sériques.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '48h', indications: ['Grossesse', 'Anémie'], popularity: 74, keywords: ['bébé', 'croissance'] },
  { id: 'i9', code: 'DDM', name: 'D-Dimères', nameAr: 'دي-ديمير', category: 'biochimie', description: 'Recherche de dégradation de la fibrine.', preparation: 'Non requis', sampleType: 'Sang veineux', turnaroundTime: '6h', indications: ['Phlébite', 'Embolie'], popularity: 72, keywords: ['caillot', 'jambe'] }
];

export const LABORATORIES: Laboratory[] = [
  {
    id: 'l1', name: 'Laboratoire Central de Biologie - Dr. Amari', nameAr: 'مخبر التحاليل الطبية د. عماري', wilaya: 'Alger', commune: 'Hydra',
    address: '04 Rue des Jardins, Hydra, Alger', coordinates: { lat: 36.741, lng: 3.033 },
    openingHours: [{ day: 'Samedi-Jeudi', morning: '07:30-12:00', afternoon: '13:00-18:00' }],
    specialties: ['hematologie', 'biochimie', 'microbiologie'],
    certifications: ['ISO 15189', 'Ministère de la Santé'],
    services: ['Prélèvement à domicile', 'Parking', 'Accès PMR'],
    pricing: ANALYSES.map(a => ({ analysisId: a.id, price: Math.floor(Math.random() * 5000) + 500, insuranceCovered: true })),
    rating: 4.8, reviewCount: 156, bookingEnabled: true,
    resultDelivery: { online: true, sms: true, email: true, inPerson: true }
  },
  {
    id: 'l2', name: 'Bio-Health Oran', nameAr: 'بيو هيلث وهران', wilaya: 'Oran', commune: 'Bir El Djir',
    address: 'Cité 500 logements, Bir El Djir, Oran', coordinates: { lat: 35.727, lng: -0.589 },
    openingHours: [{ day: 'Samedi-Jeudi', morning: '08:00-12:00', afternoon: '13:30-19:00', is24h: true }],
    specialties: ['hematologie', 'biochimie', 'immunologie', 'hormonologie'],
    certifications: ['Agrément National'],
    services: ['Urgence 24h', 'Prélèvement pédiatrique'],
    pricing: ANALYSES.map(a => ({ analysisId: a.id, price: Math.floor(Math.random() * 4500) + 600, insuranceCovered: true })),
    rating: 4.6, reviewCount: 89, bookingEnabled: true,
    resultDelivery: { online: true, sms: false, email: true, inPerson: true }
  },
  {
    id: 'l3', name: 'Labo Constantine Est', nameAr: 'مخبر قسنطينة شرق', wilaya: 'Constantine', commune: 'El Khroub',
    address: 'Zone Industrielle, El Khroub, Constantine', coordinates: { lat: 36.262, lng: 6.691 },
    openingHours: [{ day: 'Samedi-Mercredi', morning: '07:00-12:00', afternoon: '13:00-17:00' }],
    specialties: ['microbiologie', 'hematologie', 'genetique'],
    certifications: ['ISO 9001'],
    services: ['Prélèvement entreprise', 'Résultats rapides'],
    pricing: ANALYSES.map(a => ({ analysisId: a.id, price: Math.floor(Math.random() * 5500) + 400, insuranceCovered: false })),
    rating: 4.4, reviewCount: 42, bookingEnabled: true,
    resultDelivery: { online: true, sms: true, email: false, inPerson: true }
  },
  {
    id: 'l4', name: 'Elite-Bio Sétif', nameAr: 'إيليت بيو سطيف', wilaya: 'Sétif', commune: 'Sétif',
    address: 'Rue 1er Novembre, Sétif center', coordinates: { lat: 36.191, lng: 5.413 },
    openingHours: [{ day: 'Samedi-Jeudi', morning: '08:00-18:00', afternoon: '' }],
    specialties: ['biochimie', 'hormonologie'],
    certifications: ['Ministère de la Santé'],
    services: ['Parking'],
    pricing: ANALYSES.map(a => ({ analysisId: a.id, price: Math.floor(Math.random() * 4000) + 500, insuranceCovered: true })),
    rating: 4.9, reviewCount: 210, bookingEnabled: true,
    resultDelivery: { online: true, sms: true, email: true, inPerson: true }
  },
  // Adding more dummy labs to reach 20+
  ...Array.from({ length: 16 }).map((_, i) => ({
    id: `l-extra-${i}`,
    name: `Laboratoire Médical ${WILAYAS[i + 4]}`,
    nameAr: `مخبر ${WILAYAS[i + 4]} للتحاليل`,
    wilaya: WILAYAS[i + 4],
    commune: 'Centre-ville',
    address: `Rue de la Liberté, ${WILAYAS[i + 4]}`,
    coordinates: { lat: 36 + (Math.random() - 0.5) * 2, lng: 3 + (Math.random() - 0.5) * 2 },
    openingHours: [{ day: 'Samedi-Jeudi', morning: '08:00-12:00', afternoon: '13:00-17:00' }],
    specialties: ['hematologie', 'biochimie'] as AnalysisCategory[],
    certifications: ['Agrément National'],
    services: ['Standard'],
    pricing: ANALYSES.slice(0, 10).map(a => ({ analysisId: a.id, price: 1200, insuranceCovered: true })),
    rating: 4.0 + Math.random(),
    reviewCount: Math.floor(Math.random() * 100),
    bookingEnabled: Math.random() > 0.3,
    resultDelivery: { online: true, sms: true, email: true, inPerson: true }
  }))
];
