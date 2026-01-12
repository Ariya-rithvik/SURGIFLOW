
export type SurgeryType = 'CARDIAC_TRANSPLANT' | 'CRANIOTOMY' | 'ABDOMINAL_TRAUMA';

export interface Vitals {
  heartRate: number;
  bloodPressure: string;
  spO2: number;
  temp: number;
  notes: string;
}

export interface PatientInfo {
  name: string;
  age: number;
  sex: string;
  procedure: SurgeryType;
  surgeon: string;
}

export interface Recommendation {
  status: 'STABLE' | 'CRITICAL ALERT' | 'ADVISORY';
  actions: string[];
  successRate?: string;
  rationale?: string; // For students
  timestamp: string;
}

export interface VitalHistoryPoint {
  time: string;
  hr: number;
  spo2: number;
  bp_sys: number;
  temp: number;
}
