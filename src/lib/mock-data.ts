import { Patient, Appointment, Invoice, InventoryItem, ChatMessage } from './types';

export const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    phone: '+1 234 567 8901',
    email: 'sarah.j@example.com',
    dob: '1992-05-15',
    lastVisit: '2023-10-20',
    balance: 150,
    status: 'Active',
    history: [
      { date: '2023-10-20', procedure: 'Regular Cleaning', notes: 'Patient has mild gingivitis.' },
      { date: '2023-04-12', procedure: 'Filling', notes: 'Upper left molar.' }
    ]
  },
  {
    id: '2',
    name: 'Michael Chen',
    phone: '+1 234 567 8902',
    email: 'm.chen@example.com',
    dob: '1985-11-22',
    lastVisit: '2023-11-05',
    balance: 0,
    status: 'Active',
    history: [
      { date: '2023-11-05', procedure: 'Extraction', notes: 'Wisdom tooth removed.' }
    ]
  },
  {
    id: '3',
    name: 'Emma Wilson',
    phone: '+1 234 567 8903',
    email: 'emma.w@example.com',
    dob: '2000-01-30',
    balance: 450,
    status: 'Active',
    history: []
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: 'a1',
    patientId: '1',
    patientName: 'Sarah Johnson',
    dentistName: 'Dr. Smith',
    date: new Date().toISOString().split('T')[0],
    time: '09:00',
    duration: 30,
    status: 'Scheduled',
    type: 'Cleaning',
    chair: 1
  },
  {
    id: 'a2',
    patientId: '2',
    patientName: 'Michael Chen',
    dentistName: 'Dr. Lee',
    date: new Date().toISOString().split('T')[0],
    time: '10:30',
    duration: 60,
    status: 'Scheduled',
    type: 'Root Canal',
    chair: 2
  }
];

export const mockInvoices: Invoice[] = [
  {
    id: 'inv1',
    patientId: '1',
    patientName: 'Sarah Johnson',
    date: '2023-11-10',
    amount: 250,
    paid: 100,
    status: 'Partial',
    items: [{ description: 'Scaling & Polishing', cost: 250 }]
  },
  {
    id: 'inv2',
    patientId: '2',
    patientName: 'Michael Chen',
    date: '2023-11-12',
    amount: 500,
    paid: 500,
    status: 'Paid',
    items: [{ description: 'Wisdom Tooth Extraction', cost: 500 }]
  }
];

export const mockInventory: InventoryItem[] = [
  { id: 'i1', name: 'Dental Gloves (M)', category: 'Disposables', stock: 15, minStock: 20, unit: 'Boxes' },
  { id: 'i2', name: 'Composite Resin', category: 'Materials', stock: 45, minStock: 10, unit: 'Units' },
  { id: 'i3', name: 'Local Anesthesia', category: 'Medication', stock: 8, minStock: 15, unit: 'Vials' }
];

export const mockMessages: ChatMessage[] = [
  { id: 'm1', patientId: '1', text: 'Hi, I need to reschedule my cleaning.', sender: 'patient', timestamp: '2023-11-15T10:00:00Z' },
  { id: 'm2', patientId: '1', text: 'Sure Sarah! We have an opening at 2 PM tomorrow. Does that work?', sender: 'clinic', timestamp: '2023-11-15T10:05:00Z' }
];