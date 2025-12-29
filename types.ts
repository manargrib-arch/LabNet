
export type AnalysisCategory = 'hematologie' | 'biochimie' | 'microbiologie' | 'immunologie' | 'hormonologie' | 'genetique';

export interface Analysis {
  id: string;
  code: string;
  name: string;
  nameAr: string;
  category: AnalysisCategory;
  description: string;
  preparation: string;
  sampleType: string;
  turnaroundTime: string;
  indications: string[];
  popularity: number;
  keywords: string[];
  price?: number;
}

export interface Laboratory {
  id: string;
  name: string;
  nameAr: string;
  wilaya: string;
  commune: string;
  address: string;
  coordinates: { lat: number; lng: number };
  openingHours: {
    day: string;
    morning: string;
    afternoon: string;
    is24h?: boolean;
  }[];
  specialties: AnalysisCategory[];
  certifications: string[];
  services: string[];
  pricing: {
    analysisId: string;
    price: number;
    insuranceCovered: boolean;
  }[];
  rating: number;
  reviewCount: number;
  bookingEnabled: boolean;
  resultDelivery: {
    online: boolean;
    sms: boolean;
    email: boolean;
    inPerson: boolean;
  };
}

export interface Appointment {
  id: string;
  patientId: string;
  labId: string;
  analysisIds: string[];
  date: string;
  timeSlot: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

export interface MedicalResult {
  id: string;
  patientId: string;
  labId: string;
  date: string;
  analysisName: string;
  status: 'normal' | 'alert' | 'pending';
  fileUrl: string;
  values: {
    parameter: string;
    value: number;
    unit: string;
    min: number;
    max: number;
  }[];
}
