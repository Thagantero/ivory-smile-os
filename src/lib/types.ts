export interface Patient {
  id: string;
  name: string;
  phone: string;
  email: string;
  dob: string;
  lastVisit?: string;
  balance: number;
  status: 'Active' | 'Inactive';
  history: { date: string; procedure: string; notes: string }[];
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  dentistName: string;
  date: string;
  time: string;
  duration: number; // minutes
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'Missed';
  type: 'Checkup' | 'Cleaning' | 'Root Canal' | 'Extraction' | 'Filling';
  chair: number;
}

export interface Invoice {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  amount: number;
  paid: number;
  status: 'Paid' | 'Partial' | 'Unpaid';
  items: { description: string; cost: number }[];
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
}

export interface ChatMessage {
  id: string;
  patientId: string;
  text: string;
  sender: 'clinic' | 'patient';
  timestamp: string;
}