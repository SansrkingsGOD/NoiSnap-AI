export interface WoundImage {
  id: string;
  date: string;
  label: string;
  location: string;
  aiFindings: string[];
  riskScore: number;
  status: 'active' | 'healing' | 'healed' | 'worsening';
  gradientFrom: string;
  gradientTo: string;
  icon: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  time: string;
  type: 'screening' | 'referral' | 'ai_alert' | 'treatment' | 'lab_result' | 'voice_note' | 'photo';
  title: string;
  description: string;
  riskScore?: number;
  severity?: 'info' | 'warning' | 'critical' | 'success';
  by: string;
}

export interface MedicalHistoryItem {
  category: string;
  items: { label: string; value: string; status?: 'normal' | 'warning' | 'critical' }[];
}

export interface VisitRecord {
  id: string;
  date: string;
  type: string;
  riskScore: number;
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  findings: string[];
  vitals: { bp: string; sugar: string; temp: string };
  ashaWorker: string;
  notes: string;
}

export interface VoiceNote {
  id: string;
  date: string;
  duration: string;
  by: string;
  transcript: string;
  tags: string[];
}

export interface TreatmentNote {
  id: string;
  date: string;
  by: string;
  role: string;
  note: string;
  medications?: string[];
  instructions?: string[];
}

export interface ReferralRecord {
  id: string;
  date: string;
  referredTo: string;
  specialist: string;
  facility: string;
  reason: string;
  status: 'Pending' | 'Accepted' | 'Completed' | 'Declined';
  priority: 'Routine' | 'Urgent' | 'Emergency';
  notes: string;
  responseDate?: string;
}

// --- Sunita Sharma (PT-002) — Critical patient with rich clinical history ---

export const patientProfile = {
  id: 'PT-002',
  name: 'Sunita Sharma',
  age: 52,
  gender: 'F' as const,
  dob: '1973-04-18',
  village: 'Bagru',
  district: 'Jaipur',
  state: 'Rajasthan',
  phone: '+91 97xxx-xxxxx',
  aadhaarLast4: '8472',
  bloodGroup: 'B+',
  avatar: 'SS',
  diabetesType: 'Type 2' as const,
  diagnosedYear: 2007,
  yearsWithDiabetes: 18,
  hba1c: 10.1,
  hba1cHistory: [
    { date: '2024-04', value: 8.4 },
    { date: '2024-07', value: 9.0 },
    { date: '2024-10', value: 9.6 },
    { date: '2025-01', value: 10.1 },
  ],
  riskLevel: 'Critical' as const,
  riskScore: 91,
  riskHistory: [
    { date: '2024-08', score: 42 },
    { date: '2024-09', score: 51 },
    { date: '2024-10', score: 58 },
    { date: '2024-11', score: 65 },
    { date: '2024-12', score: 76 },
    { date: '2025-01', score: 91 },
  ],
  followUpStatus: 'Overdue' as const,
  lastVisit: '2025-01-14',
  nextFollowUp: '2025-01-21',
  ashaWorker: 'Anita Kumari',
  ashaPhone: '+91 98xxx-xxxxx',
  registeredDate: '2024-06-12',
  totalVisits: 14,
  emergencyContact: 'Ramesh Sharma (Husband)',
  emergencyPhone: '+91 94xxx-xxxxx',
  occupation: 'Homemaker',
  bmi: 31.2,
  smokingStatus: 'Non-smoker',
  alcoholUse: 'None',
};

export const woundImages: WoundImage[] = [
  {
    id: 'WI-001',
    date: '2025-01-14',
    label: 'Current — Right Plantar Surface',
    location: 'Right foot, plantar metatarsal head',
    aiFindings: [
      'Grade 2 ulcer detected (2.1 cm × 1.8 cm)',
      'Wound depth estimated at 3mm',
      'Periulcer callus present',
      'Early signs of maceration on wound edges',
      'No visible bone or tendon exposure',
    ],
    riskScore: 91,
    status: 'worsening',
    gradientFrom: '#ef4444',
    gradientTo: '#dc2626',
    icon: '🔴',
  },
  {
    id: 'WI-002',
    date: '2024-12-28',
    label: 'Previous — Right Plantar Surface',
    location: 'Right foot, plantar metatarsal head',
    aiFindings: [
      'Grade 1 ulcer detected (1.4 cm × 1.1 cm)',
      'Superficial wound depth',
      'Callus formation surrounding area',
      'No maceration observed',
    ],
    riskScore: 76,
    status: 'active',
    gradientFrom: '#f97316',
    gradientTo: '#ea580c',
    icon: '🟠',
  },
];

export const aiSummary = {
  overallAssessment: 'Critical — Immediate specialist intervention required',
  riskClassification: 'IWGDF Risk Category 3 (Active ulcer with peripheral neuropathy)',
  keyFindings: [
    'Right plantar ulcer has progressed from Grade 1 to Grade 2 in 17 days',
    'Wound area increased by 50% (1.54 cm² → 3.78 cm²)',
    'Longitudinal AI comparison shows accelerating tissue deterioration',
    'Peripheral neuropathy confirmed — loss of 10g monofilament sensation in 7/10 sites',
    'Bilateral pedal edema worsening — possible vascular compromise',
    'HbA1c trend shows progressive glycemic deterioration (8.4% → 10.1% over 9 months)',
  ],
  recommendations: [
    'Urgent referral to wound care specialist within 24 hours',
    'Offloading with total contact cast or irremovable walker',
    'Initiate empiric antibiotics pending wound culture results',
    'Optimize glycemic control — consider insulin intensification',
    'Daily wound assessment and dressing changes with saline irrigation',
    'Vascular assessment (ABI test) to rule out peripheral arterial disease',
  ],
  confidenceScore: 96.4,
  modelVersion: 'NoiSnap AI v2.4.1',
  analysisTimestamp: '2025-01-14T14:32:00',
};

export const timeline: TimelineEvent[] = [
  {
    id: 'TL-001',
    date: '2025-01-14',
    time: '2:32 PM',
    type: 'ai_alert',
    title: 'AI Risk Escalation Alert',
    description: 'Risk score escalated from 76 to 91. Ulcer progression detected — wound area increased 50% since last visit. Immediate specialist referral recommended.',
    riskScore: 91,
    severity: 'critical',
    by: 'NoiSnap AI v2.4',
  },
  {
    id: 'TL-002',
    date: '2025-01-14',
    time: '2:15 PM',
    type: 'photo',
    title: 'Foot Image Captured',
    description: 'Right plantar surface photographed during screening visit. AI analysis completed in 3.2 seconds. Grade 2 ulcer identified with 96.4% confidence.',
    severity: 'warning',
    by: 'Anita Kumari (ASHA)',
  },
  {
    id: 'TL-003',
    date: '2025-01-14',
    time: '2:00 PM',
    type: 'screening',
    title: 'Follow-up Screening Visit',
    description: 'Routine wound check visit. Patient reports increased pain and swelling in right foot over past 5 days. Wound dressing was soiled and malodorous.',
    riskScore: 91,
    severity: 'critical',
    by: 'Anita Kumari (ASHA)',
  },
  {
    id: 'TL-004',
    date: '2025-01-10',
    time: '11:00 AM',
    type: 'voice_note',
    title: 'Voice Note Recorded',
    description: 'Patient called to report worsening foot pain and difficulty walking. Advised to keep wound clean and avoid weight-bearing. Scheduled early follow-up.',
    by: 'Anita Kumari (ASHA)',
  },
  {
    id: 'TL-005',
    date: '2025-01-05',
    time: '3:30 PM',
    type: 'referral',
    title: 'Referral to Dr. Priya Sharma',
    description: 'Referred to PHC Medical Officer for wound assessment. Doctor prescribed Augmentin 625mg and Metformin dose adjustment. Follow-up in 2 weeks.',
    severity: 'warning',
    by: 'System (Auto-referral)',
  },
  {
    id: 'TL-006',
    date: '2024-12-28',
    time: '10:45 AM',
    type: 'screening',
    title: 'Screening Visit — Wound Documented',
    description: 'Grade 1 ulcer first documented on right plantar surface. Risk score: 76. AI detected callus formation and early tissue breakdown. Wound care protocol initiated.',
    riskScore: 76,
    severity: 'warning',
    by: 'Anita Kumari (ASHA)',
  },
  {
    id: 'TL-007',
    date: '2024-12-15',
    time: '9:30 AM',
    type: 'lab_result',
    title: 'Lab Results — HbA1c 9.6%',
    description: 'HbA1c result received from district lab. Shows worsening glycemic control. Previous reading was 9.0% (July 2024). Physician notified for medication adjustment.',
    severity: 'warning',
    by: 'District Lab, Jaipur',
  },
  {
    id: 'TL-008',
    date: '2024-11-20',
    time: '11:00 AM',
    type: 'screening',
    title: 'Routine Screening Visit',
    description: 'Biweekly screening completed. Callus detected on right plantar area. Neuropathy test: 6/10 monofilament sites positive. Risk score: 65.',
    riskScore: 65,
    severity: 'info',
    by: 'Anita Kumari (ASHA)',
  },
  {
    id: 'TL-009',
    date: '2024-10-08',
    time: '10:00 AM',
    type: 'treatment',
    title: 'Medication Updated',
    description: 'Metformin increased from 500mg to 1000mg twice daily. Cilostazol 100mg added for peripheral vascular support. Instructed on daily foot inspection.',
    by: 'Dr. Priya Sharma (PHC MO)',
  },
  {
    id: 'TL-010',
    date: '2024-06-12',
    time: '9:00 AM',
    type: 'screening',
    title: 'Initial Registration & Baseline Screening',
    description: 'Patient registered in NoiSnap AI program during village health camp. Baseline foot photographs taken. Initial risk assessment: Moderate (score 42). Bilateral mild peripheral neuropathy noted.',
    riskScore: 42,
    severity: 'info',
    by: 'Anita Kumari (ASHA)',
  },
];

export const medicalHistory: MedicalHistoryItem[] = [
  {
    category: 'Diabetes Profile',
    items: [
      { label: 'Diabetes Type', value: 'Type 2 Diabetes Mellitus', status: 'critical' },
      { label: 'Duration', value: '18 years (Diagnosed 2007)' },
      { label: 'Current HbA1c', value: '10.1%', status: 'critical' },
      { label: 'Fasting Blood Sugar', value: '218 mg/dL', status: 'critical' },
      { label: 'Post-prandial Sugar', value: '312 mg/dL', status: 'critical' },
    ],
  },
  {
    category: 'Current Medications',
    items: [
      { label: 'Metformin', value: '1000mg twice daily' },
      { label: 'Glimepiride', value: '2mg once daily' },
      { label: 'Cilostazol', value: '100mg twice daily' },
      { label: 'Augmentin', value: '625mg three times daily (started 5 Jan)' },
      { label: 'Pantoprazole', value: '40mg once daily' },
    ],
  },
  {
    category: 'Comorbidities',
    items: [
      { label: 'Hypertension', value: 'Stage 2 — on Amlodipine 5mg', status: 'warning' },
      { label: 'Dyslipidemia', value: 'Total cholesterol 242 mg/dL', status: 'warning' },
      { label: 'Obesity', value: 'BMI 31.2 kg/m²', status: 'warning' },
      { label: 'Peripheral Neuropathy', value: 'Bilateral, progressive', status: 'critical' },
      { label: 'Chronic Kidney Disease', value: 'Stage 2 (eGFR 72)', status: 'warning' },
    ],
  },
  {
    category: 'Foot-Specific History',
    items: [
      { label: 'IWGDF Risk Category', value: 'Category 3 — Active ulcer', status: 'critical' },
      { label: 'Monofilament Test', value: '3/10 sites positive (severe loss)', status: 'critical' },
      { label: 'Pedal Pulses', value: 'Weak dorsalis pedis bilaterally', status: 'warning' },
      { label: 'Ankle-Brachial Index', value: 'Not yet assessed — pending referral' },
      { label: 'Previous Ulcers', value: 'None prior to current episode' },
      { label: 'Deformity', value: 'Hallux valgus right foot (mild)', status: 'warning' },
    ],
  },
  {
    category: 'Vitals (Last Visit)',
    items: [
      { label: 'Blood Pressure', value: '148/92 mmHg', status: 'warning' },
      { label: 'Heart Rate', value: '82 bpm', status: 'normal' },
      { label: 'Temperature', value: '37.2°C', status: 'normal' },
      { label: 'SpO2', value: '96%', status: 'normal' },
      { label: 'Weight', value: '78 kg' },
    ],
  },
];

export const visitRecords: VisitRecord[] = [
  {
    id: 'VR-001',
    date: '2025-01-14',
    type: 'Wound Check',
    riskScore: 91,
    riskLevel: 'Critical',
    findings: ['Grade 2 ulcer progression', 'Periulcer maceration', 'Bilateral edema worsening', 'Malodorous wound discharge'],
    vitals: { bp: '148/92', sugar: '218 mg/dL', temp: '37.2°C' },
    ashaWorker: 'Anita Kumari',
    notes: 'Patient reports increased pain and difficulty walking for 5 days. Wound dressing was soiled. Cleaned with saline, fresh dressing applied. Urgent referral generated.',
  },
  {
    id: 'VR-002',
    date: '2024-12-28',
    type: 'Routine Screening',
    riskScore: 76,
    riskLevel: 'High',
    findings: ['Grade 1 ulcer on right plantar', 'Callus formation', 'Peripheral neuropathy confirmed'],
    vitals: { bp: '142/88', sugar: '196 mg/dL', temp: '36.8°C' },
    ashaWorker: 'Anita Kumari',
    notes: 'New ulcer discovered during routine screening. Wound care protocol initiated. Patient educated on offloading and daily wound inspection. Referral to PHC generated.',
  },
  {
    id: 'VR-003',
    date: '2024-11-20',
    type: 'Neuropathy Test',
    riskScore: 65,
    riskLevel: 'High',
    findings: ['Callus on right plantar area', '6/10 monofilament sites positive', 'Dry skin bilateral'],
    vitals: { bp: '140/86', sugar: '188 mg/dL', temp: '36.6°C' },
    ashaWorker: 'Anita Kumari',
    notes: 'Comprehensive neuropathy assessment performed. Significant loss of protective sensation confirmed. Advised therapeutic footwear and daily moisturizing.',
  },
  {
    id: 'VR-004',
    date: '2024-10-08',
    type: 'Post-Referral',
    riskScore: 58,
    riskLevel: 'Moderate',
    findings: ['Early callus formation', 'Reduced vibration sense', 'Mild hallux valgus'],
    vitals: { bp: '138/84', sugar: '176 mg/dL', temp: '36.5°C' },
    ashaWorker: 'Anita Kumari',
    notes: 'Follow-up after physician visit. Medication adjusted — Metformin dose increased. New prescription for Cilostazol. Patient counseled on importance of glycemic control.',
  },
  {
    id: 'VR-005',
    date: '2024-08-22',
    type: 'Routine Screening',
    riskScore: 51,
    riskLevel: 'Moderate',
    findings: ['Mild dryness', 'Reduced sensation in toes', 'Adequate pedal pulses'],
    vitals: { bp: '136/82', sugar: '168 mg/dL', temp: '36.6°C' },
    ashaWorker: 'Anita Kumari',
    notes: 'Second screening visit. Mild progression in neuropathy symptoms. Continued foot care education. Patient compliance moderate — sometimes forgets medications.',
  },
  {
    id: 'VR-006',
    date: '2024-06-12',
    type: 'Initial Screening',
    riskScore: 42,
    riskLevel: 'Moderate',
    findings: ['Mild peripheral neuropathy', 'Dry cracked heels', 'No active wounds'],
    vitals: { bp: '134/80', sugar: '162 mg/dL', temp: '36.5°C' },
    ashaWorker: 'Anita Kumari',
    notes: 'Initial baseline screening during village health camp. Patient enrolled in NoiSnap AI monitoring program. Baseline photographs captured. Foot care kit provided.',
  },
];

export const voiceNotes: VoiceNote[] = [
  {
    id: 'VN-001',
    date: '2025-01-14',
    duration: '1:42',
    by: 'Anita Kumari',
    transcript: 'Patient Sunita Sharma visited today for wound check. The ulcer on her right foot has gotten bigger since last visit. She says the pain has increased significantly over the past week and she is having difficulty walking. The wound had a bad smell when I removed the dressing. I cleaned it and applied fresh dressing. She also mentioned her sugar levels have been very high lately because she ran out of Metformin for three days. I have generated an urgent referral. She needs to see the doctor as soon as possible.',
    tags: ['Wound progression', 'Medication gap', 'Urgent'],
  },
  {
    id: 'VN-002',
    date: '2025-01-10',
    duration: '0:58',
    by: 'Anita Kumari',
    transcript: 'Received phone call from Sunita Sharma. She is complaining about more pain in her right foot and says the wound area looks reddish and swollen. I told her to keep the foot elevated, not walk barefoot, and to keep the wound clean and dry. I am scheduling an early visit for day after tomorrow.',
    tags: ['Phone call', 'Worsening symptoms'],
  },
  {
    id: 'VN-003',
    date: '2024-12-28',
    duration: '2:15',
    by: 'Anita Kumari',
    transcript: 'First time documenting a wound on Sunita ji\'s foot. Found a small open area on the bottom of her right foot near the big toe joint. She didn\'t even know it was there because she cannot feel that area properly. The AI scan says it is Grade 1 ulcer. I have cleaned the wound, applied antiseptic, and covered with sterile dressing. Explained to her and her husband about daily wound care. Also generated referral to PHC for proper assessment. She is worried about the cost of treatment.',
    tags: ['First wound', 'Neuropathy', 'Cost concern'],
  },
];

export const treatmentNotes: TreatmentNote[] = [
  {
    id: 'TN-001',
    date: '2025-01-14',
    by: 'Anita Kumari',
    role: 'ASHA Worker',
    note: 'Wound care performed during home visit. Removed soiled dressing, irrigated wound with normal saline, debrided loose tissue at wound edges. Applied fresh sterile dressing with povidone-iodine gauze. Patient instructed to keep foot elevated and avoid weight-bearing.',
    instructions: [
      'Keep wound dry and clean',
      'Change dressing daily',
      'Do not walk barefoot',
      'Elevate foot when resting',
      'Take all medications on time',
      'Call immediately if fever develops',
    ],
  },
  {
    id: 'TN-002',
    date: '2025-01-05',
    by: 'Dr. Priya Sharma',
    role: 'PHC Medical Officer',
    note: 'Patient seen at PHC for wound assessment. Grade 1-2 ulcer on right plantar surface, approximately 1.6 cm diameter. No signs of deep infection currently, but periulcer erythema noted. Started empiric antibiotics. Adjusted diabetes medication. Advised strict offloading.',
    medications: [
      'Augmentin 625mg TDS × 14 days',
      'Metformin 1000mg BD (dose maintained)',
      'Glimepiride 2mg OD (dose maintained)',
      'Pantoprazole 40mg OD (gastroprotection)',
    ],
    instructions: [
      'Complete full antibiotic course',
      'Daily saline wound irrigation',
      'Return in 2 weeks for reassessment',
      'Monitor blood sugar 4 times daily',
      'Seek emergency care if fever >38.5°C or wound worsens rapidly',
    ],
  },
  {
    id: 'TN-003',
    date: '2024-12-28',
    by: 'Anita Kumari',
    role: 'ASHA Worker',
    note: 'New wound discovered during routine screening. Initiated standard wound care protocol as per NoiSnap AI guidelines. Wound cleaned, antiseptic applied, sterile dressing placed. Patient and family counseled on wound care, hygiene, and danger signs.',
    instructions: [
      'Inspect wound daily for signs of infection',
      'Keep dressing clean and dry',
      'Wash hands before touching wound',
      'Wear prescribed footwear at all times',
      'Attend PHC appointment within 1 week',
    ],
  },
  {
    id: 'TN-004',
    date: '2024-10-08',
    by: 'Dr. Priya Sharma',
    role: 'PHC Medical Officer',
    note: 'Follow-up assessment. No active wounds but progressive neuropathy and early callus formation concerning. Adjusted medications for better glycemic control. Prescribed Cilostazol for peripheral vascular support. Comprehensive foot care education provided.',
    medications: [
      'Metformin increased to 1000mg BD',
      'Cilostazol 100mg BD (new)',
      'Amlodipine 5mg OD (continued)',
    ],
    instructions: [
      'Daily foot inspection using mirror',
      'Moisturize feet daily (avoid between toes)',
      'Never go barefoot',
      'Cut toenails straight across',
      'Blood sugar monitoring twice weekly',
    ],
  },
];

export const referralRecords: ReferralRecord[] = [
  {
    id: 'REF-001',
    date: '2025-01-14',
    referredTo: 'Wound Care Specialist',
    specialist: 'Dr. Manoj Agarwal',
    facility: 'SMS Hospital, Jaipur',
    reason: 'Grade 2 ulcer with progressive deterioration. AI analysis shows 50% wound area increase in 17 days. Possible deep tissue involvement. Requires urgent specialist assessment and advanced wound management.',
    status: 'Pending',
    priority: 'Urgent',
    notes: 'AI-generated referral. Risk score 91/100. Patient needs assessment within 24-48 hours. Transport arrangement needed — patient has difficulty walking.',
  },
  {
    id: 'REF-002',
    date: '2025-01-05',
    referredTo: 'PHC Medical Officer',
    specialist: 'Dr. Priya Sharma',
    facility: 'PHC Bagru, Jaipur',
    reason: 'New diabetic foot ulcer requiring physician assessment, antibiotic initiation, and medication review.',
    status: 'Completed',
    priority: 'Urgent',
    notes: 'Patient seen on same day. Antibiotics started. Medication adjusted. Follow-up scheduled in 2 weeks.',
    responseDate: '2025-01-05',
  },
  {
    id: 'REF-003',
    date: '2024-10-01',
    referredTo: 'PHC Medical Officer',
    specialist: 'Dr. Priya Sharma',
    facility: 'PHC Bagru, Jaipur',
    reason: 'Progressive peripheral neuropathy and suboptimal glycemic control. Medication review and intensification needed.',
    status: 'Completed',
    priority: 'Routine',
    notes: 'Seen on 8 Oct 2024. Metformin dose increased, Cilostazol added. Good counseling session with patient.',
    responseDate: '2024-10-08',
  },
];
