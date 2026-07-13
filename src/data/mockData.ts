export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F';
  village: string;
  district: string;
  lastVisit: string;
  nextFollowUp: string;
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  riskScore: number;
  followUpStatus: 'Scheduled' | 'Overdue' | 'Completed' | 'Pending';
  diabetesType: 'Type 1' | 'Type 2';
  yearsWithDiabetes: number;
  hba1c: number;
  findings: string[];
  ashaWorker: string;
  phone: string;
  avatar: string;
}

export interface AIAlert {
  id: string;
  patientName: string;
  patientId: string;
  type: 'risk_escalation' | 'new_finding' | 'missed_followup' | 'referral_needed' | 'improvement';
  severity: 'info' | 'warning' | 'critical' | 'success';
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface FollowUp {
  id: string;
  patientName: string;
  patientId: string;
  village: string;
  date: string;
  time: string;
  type: 'Routine Screening' | 'Post-Referral' | 'Wound Check' | 'Neuropathy Test';
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  ashaWorker: string;
}

export const patients: Patient[] = [
  {
    id: 'PT-001',
    name: 'Rajesh Kumar',
    age: 58,
    gender: 'M',
    village: 'Sunderpura',
    district: 'Jaipur',
    lastVisit: '2025-01-12',
    nextFollowUp: '2025-01-19',
    riskLevel: 'High',
    riskScore: 78,
    followUpStatus: 'Scheduled',
    diabetesType: 'Type 2',
    yearsWithDiabetes: 12,
    hba1c: 9.2,
    findings: ['Callus formation on left heel', 'Reduced sensation in toes', 'Dry cracked skin'],
    ashaWorker: 'Meera Devi',
    phone: '+91 98xxx-xxxxx',
    avatar: 'RK',
  },
  {
    id: 'PT-002',
    name: 'Sunita Sharma',
    age: 52,
    gender: 'F',
    village: 'Bagru',
    district: 'Jaipur',
    lastVisit: '2025-01-14',
    nextFollowUp: '2025-01-21',
    riskLevel: 'Critical',
    riskScore: 91,
    followUpStatus: 'Overdue',
    diabetesType: 'Type 2',
    yearsWithDiabetes: 18,
    hba1c: 10.1,
    findings: ['Grade 2 ulcer on right plantar', 'Peripheral neuropathy', 'Edema in both feet'],
    ashaWorker: 'Anita Kumari',
    phone: '+91 97xxx-xxxxx',
    avatar: 'SS',
  },
  {
    id: 'PT-003',
    name: 'Mohan Lal Verma',
    age: 65,
    gender: 'M',
    village: 'Chomu',
    district: 'Jaipur',
    lastVisit: '2025-01-13',
    nextFollowUp: '2025-01-27',
    riskLevel: 'Moderate',
    riskScore: 45,
    followUpStatus: 'Scheduled',
    diabetesType: 'Type 2',
    yearsWithDiabetes: 8,
    hba1c: 7.8,
    findings: ['Mild callus on right foot', 'Adequate pedal pulse'],
    ashaWorker: 'Meera Devi',
    phone: '+91 94xxx-xxxxx',
    avatar: 'ML',
  },
  {
    id: 'PT-004',
    name: 'Kamla Devi',
    age: 61,
    gender: 'F',
    village: 'Phagi',
    district: 'Jaipur',
    lastVisit: '2025-01-10',
    nextFollowUp: '2025-01-17',
    riskLevel: 'Low',
    riskScore: 15,
    followUpStatus: 'Completed',
    diabetesType: 'Type 2',
    yearsWithDiabetes: 5,
    hba1c: 6.9,
    findings: ['No visible abnormalities', 'Good foot hygiene'],
    ashaWorker: 'Priya Meena',
    phone: '+91 96xxx-xxxxx',
    avatar: 'KD',
  },
  {
    id: 'PT-005',
    name: 'Bhagwan Singh',
    age: 70,
    gender: 'M',
    village: 'Dudu',
    district: 'Jaipur',
    lastVisit: '2025-01-11',
    nextFollowUp: '2025-01-18',
    riskLevel: 'High',
    riskScore: 72,
    followUpStatus: 'Overdue',
    diabetesType: 'Type 2',
    yearsWithDiabetes: 15,
    hba1c: 8.7,
    findings: ['Charcot foot deformity (left)', 'Loss of protective sensation', 'Previous ulcer history'],
    ashaWorker: 'Anita Kumari',
    phone: '+91 93xxx-xxxxx',
    avatar: 'BS',
  },
  {
    id: 'PT-006',
    name: 'Geeta Rani',
    age: 48,
    gender: 'F',
    village: 'Sambhar',
    district: 'Jaipur',
    lastVisit: '2025-01-15',
    nextFollowUp: '2025-01-29',
    riskLevel: 'Low',
    riskScore: 22,
    followUpStatus: 'Scheduled',
    diabetesType: 'Type 2',
    yearsWithDiabetes: 3,
    hba1c: 7.1,
    findings: ['Mild dryness', 'Normal pedal pulses bilateral'],
    ashaWorker: 'Meera Devi',
    phone: '+91 99xxx-xxxxx',
    avatar: 'GR',
  },
  {
    id: 'PT-007',
    name: 'Hari Prasad Joshi',
    age: 55,
    gender: 'M',
    village: 'Kishangarh',
    district: 'Ajmer',
    lastVisit: '2025-01-09',
    nextFollowUp: '2025-01-16',
    riskLevel: 'Moderate',
    riskScore: 52,
    followUpStatus: 'Pending',
    diabetesType: 'Type 2',
    yearsWithDiabetes: 10,
    hba1c: 8.0,
    findings: ['Fungal infection between toes', 'Ingrown toenail right foot'],
    ashaWorker: 'Priya Meena',
    phone: '+91 92xxx-xxxxx',
    avatar: 'HP',
  },
  {
    id: 'PT-008',
    name: 'Shakuntala Meena',
    age: 63,
    gender: 'F',
    village: 'Malpura',
    district: 'Tonk',
    lastVisit: '2025-01-14',
    nextFollowUp: '2025-01-28',
    riskLevel: 'Critical',
    riskScore: 88,
    followUpStatus: 'Scheduled',
    diabetesType: 'Type 2',
    yearsWithDiabetes: 20,
    hba1c: 11.3,
    findings: ['Active wound on left medial malleolus', 'Severe neuropathy', 'Poor glycemic control'],
    ashaWorker: 'Anita Kumari',
    phone: '+91 95xxx-xxxxx',
    avatar: 'SM',
  },
];

export const aiAlerts: AIAlert[] = [
  {
    id: 'AL-001',
    patientName: 'Sunita Sharma',
    patientId: 'PT-002',
    type: 'risk_escalation',
    severity: 'critical',
    message: 'Risk score escalated from 76 to 91 in 2 weeks. Ulcer progression detected on right plantar surface. Immediate specialist referral recommended.',
    timestamp: '2025-01-15T09:30:00',
    isRead: false,
  },
  {
    id: 'AL-002',
    patientName: 'Bhagwan Singh',
    patientId: 'PT-005',
    type: 'missed_followup',
    severity: 'warning',
    message: 'Follow-up visit overdue by 3 days. Patient has Charcot foot deformity and history of ulceration. High risk of complications without monitoring.',
    timestamp: '2025-01-15T08:15:00',
    isRead: false,
  },
  {
    id: 'AL-003',
    patientName: 'Shakuntala Meena',
    patientId: 'PT-008',
    type: 'referral_needed',
    severity: 'critical',
    message: 'Active wound showing signs of infection. AI analysis indicates possible cellulitis. Urgent referral to wound care specialist needed within 48 hours.',
    timestamp: '2025-01-14T16:45:00',
    isRead: true,
  },
  {
    id: 'AL-004',
    patientName: 'Kamla Devi',
    patientId: 'PT-004',
    type: 'improvement',
    severity: 'success',
    message: 'Risk score improved from 28 to 15 over 3 months. HbA1c improved to 6.9%. Continue current care protocol and biweekly screening.',
    timestamp: '2025-01-14T11:20:00',
    isRead: true,
  },
  {
    id: 'AL-005',
    patientName: 'Rajesh Kumar',
    patientId: 'PT-001',
    type: 'new_finding',
    severity: 'warning',
    message: 'New callus formation detected on left heel. Longitudinal comparison shows 40% increase in affected area since last visit. Recommend offloading footwear.',
    timestamp: '2025-01-12T14:00:00',
    isRead: true,
  },
  {
    id: 'AL-006',
    patientName: 'Hari Prasad Joshi',
    patientId: 'PT-007',
    type: 'new_finding',
    severity: 'warning',
    message: 'Fungal infection detected between 3rd and 4th toes of right foot. Recommend topical antifungal treatment and follow-up in 7 days.',
    timestamp: '2025-01-12T10:30:00',
    isRead: true,
  },
];

export const followUps: FollowUp[] = [
  {
    id: 'FU-001',
    patientName: 'Rajesh Kumar',
    patientId: 'PT-001',
    village: 'Sunderpura',
    date: '2025-01-19',
    time: '09:00 AM',
    type: 'Wound Check',
    riskLevel: 'High',
    ashaWorker: 'Meera Devi',
  },
  {
    id: 'FU-002',
    patientName: 'Sunita Sharma',
    patientId: 'PT-002',
    village: 'Bagru',
    date: '2025-01-19',
    time: '10:30 AM',
    type: 'Post-Referral',
    riskLevel: 'Critical',
    ashaWorker: 'Anita Kumari',
  },
  {
    id: 'FU-003',
    patientName: 'Mohan Lal Verma',
    patientId: 'PT-003',
    village: 'Chomu',
    date: '2025-01-20',
    time: '09:30 AM',
    type: 'Routine Screening',
    riskLevel: 'Moderate',
    ashaWorker: 'Meera Devi',
  },
  {
    id: 'FU-004',
    patientName: 'Shakuntala Meena',
    patientId: 'PT-008',
    village: 'Malpura',
    date: '2025-01-20',
    time: '11:00 AM',
    type: 'Wound Check',
    riskLevel: 'Critical',
    ashaWorker: 'Anita Kumari',
  },
  {
    id: 'FU-005',
    patientName: 'Geeta Rani',
    patientId: 'PT-006',
    village: 'Sambhar',
    date: '2025-01-21',
    time: '10:00 AM',
    type: 'Routine Screening',
    riskLevel: 'Low',
    ashaWorker: 'Meera Devi',
  },
  {
    id: 'FU-006',
    patientName: 'Bhagwan Singh',
    patientId: 'PT-005',
    village: 'Dudu',
    date: '2025-01-21',
    time: '02:00 PM',
    type: 'Neuropathy Test',
    riskLevel: 'High',
    ashaWorker: 'Anita Kumari',
  },
];

export const riskDistribution = {
  low: 142,
  moderate: 87,
  high: 45,
  critical: 14,
  total: 288,
};

export const weeklyScreenings = [
  { day: 'Mon', count: 12 },
  { day: 'Tue', count: 18 },
  { day: 'Wed', count: 9 },
  { day: 'Thu', count: 22 },
  { day: 'Fri', count: 15 },
  { day: 'Sat', count: 8 },
  { day: 'Sun', count: 3 },
];

export const monthlyTrend = [
  { month: 'Aug', screenings: 145, referrals: 12 },
  { month: 'Sep', screenings: 178, referrals: 15 },
  { month: 'Oct', screenings: 210, referrals: 18 },
  { month: 'Nov', screenings: 245, referrals: 14 },
  { month: 'Dec', screenings: 268, referrals: 21 },
  { month: 'Jan', screenings: 288, referrals: 17 },
];
