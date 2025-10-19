
export type ExtinguisherType = 'CO2' | 'Powder' | 'Water' | 'Wet Chemical' | 'Foam';
export type InspectionStatus = 'Passed' | 'Failed' | 'Due' | 'Overdue';

export interface Extinguisher {
  extinguisher_id: string;
  type: ExtinguisherType;
  location: string;
  floor: string;
  zone: 'A' | 'B' | 'C' | 'D';
  capacity: string;
  rating: string;
  rechargeable: boolean;
  photo_url: string;
  created_by: string;
  created_at: string;
  last_inspection_date: string;
  status: InspectionStatus;
  map_location: {
    x: number;
    y: number;
  }
}

export interface Inspection {
  inspection_id: string;
  extinguisher_id: string;
  date: string;
  status: 'Passed' | 'Failed';
  technician_uid: string;
  notes: string;
}

export interface Report {
  report_id: string;
  generated_by: string;
  date: string;
  technician: string;
  pdf_url: string;
  dateRange?: string;
}

export interface User {
  uid: string;
  name: string;
  role: 'technician' | 'facility-manager' | 'super-user';
  email: string;
  avatar: string;
}
