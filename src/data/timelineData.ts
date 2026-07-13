export interface TimelineVisit {
  id: string;
  visitNumber: number;
  date: string;
  displayDate: string;
  daysSinceFirst: number;
  daysSincePrevious: number | null;
  type: 'Baseline' | 'Routine Screening' | 'Wound Discovery' | 'Post-Referral' | 'Urgent Follow-up';
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  riskScore: number;
  riskColor: string;
  riskGradient: string;
  hba1c: number;
  wound: {
    present: boolean;
    grade: string | null;
    width: number | null;
    height: number | null;
    area: number | null;
    depth: number | null;
    location: string;
    imageVariant: 'healthy' | 'callus' | 'early-ulcer' | 'grade1' | 'grade2';
  };
  aiSummary: {
    headline: string;
    confidence: number;
    findings: string[];
    keyChange: string | null;
    changeType: 'improvement' | 'worsening' | 'stable' | 'new-finding' | null;
  };
  vitals: {
    bp: string;
    sugar: string;
    temp: string;
    weight: string;
  };
  treatment: {
    notes: string;
    medications: string[];
    instructions: string[];
  };
  voiceNote: {
    present: boolean;
    duration: string | null;
    transcript: string | null;
    tags: string[];
  } | null;
  ashaWorker: string;
  nextAction: string;
}

export const timelineVisits: TimelineVisit[] = [
  {
    id: 'TV-001',
    visitNumber: 1,
    date: '2024-11-20',
    displayDate: '20 Nov 2024',
    daysSinceFirst: 0,
    daysSincePrevious: null,
    type: 'Baseline',
    riskLevel: 'Moderate',
    riskScore: 48,
    riskColor: '#f59e0b',
    riskGradient: 'from-amber-400 to-amber-500',
    hba1c: 9.0,
    wound: {
      present: false,
      grade: null,
      width: null,
      height: null,
      area: null,
      depth: null,
      location: 'Right plantar, metatarsal head',
      imageVariant: 'callus',
    },
    aiSummary: {
      headline: 'Early callus formation detected, no open wound',
      confidence: 92.3,
      findings: [
        'Thickened callus on right plantar metatarsal head, approx 8mm diameter',
        'Mild loss of protective sensation — 6/10 monofilament sites positive',
        'Dry cracked skin bilateral, mild hallux valgus right foot',
        'No ulceration, no erythema, no discharge detected',
      ],
      keyChange: null,
      changeType: null,
    },
    vitals: { bp: '140/86', sugar: '188 mg/dL', temp: '36.6°C', weight: '76 kg' },
    treatment: {
      notes: 'Baseline screening completed during village health camp. Patient counseled on daily foot inspection and moisturizing. Therapeutic footwear advised.',
      medications: ['Metformin 1000mg BD', 'Amlodipine 5mg OD'],
      instructions: ['Daily foot inspection with mirror', 'Moisturize feet daily (avoid between toes)', 'Wear prescribed footwear at all times'],
    },
    voiceNote: {
      present: true,
      duration: '1:12',
      transcript:
        'First detailed screening of Sunita ji. Found thick callus on bottom of right foot. She had no idea it was there because she cannot feel that area well. Explained importance of checking feet daily. She is worried about cost but I told her screening is free. Advised to come back in 3 weeks.',
      tags: ['Baseline', 'Callus', 'Education'],
    },
    ashaWorker: 'Anita Kumari',
    nextAction: 'Follow-up in 3 weeks, callus debridement at PHC',
  },
  {
    id: 'TV-002',
    visitNumber: 2,
    date: '2024-12-12',
    displayDate: '12 Dec 2024',
    daysSinceFirst: 22,
    daysSincePrevious: 22,
    type: 'Routine Screening',
    riskLevel: 'Moderate',
    riskScore: 62,
    riskColor: '#f97316',
    riskGradient: 'from-orange-400 to-orange-500',
    hba1c: 9.4,
    wound: {
      present: true,
      grade: 'Pre-ulcerative',
      width: 0.9,
      height: 0.7,
      area: 0.63,
      depth: 0.3,
      location: 'Right plantar, metatarsal head 1',
      imageVariant: 'early-ulcer',
    },
    aiSummary: {
      headline: 'Pre-ulcerative lesion with blister formation detected',
      confidence: 89.7,
      findings: [
        'Small hemorrhagic blister (0.9 × 0.7 cm) under callus on right plantar',
        'Callus thickness increased 40% vs baseline — 1.2mm → 1.7mm',
        'Subcutaneous hemorrhage visible on AI segmentation',
        'Erythema extending 0.5cm beyond lesion margin — early inflammatory response',
      ],
      keyChange: 'New blister +40% callus growth in 22 days',
      changeType: 'worsening',
    },
    vitals: { bp: '142/88', sugar: '196 mg/dL', temp: '36.8°C', weight: '77 kg' },
    treatment: {
      notes: 'Blister de-roofed under sterile conditions, wound cleaned with saline. Non-adherent dressing applied. Patient advised strict offloading. Urgent PHC referral generated for callus debridement.',
      medications: ['Metformin 1000mg BD', 'Amlodipine 5mg OD', 'Pantoprazole 40mg OD'],
      instructions: ['Do not walk barefoot even at home', 'Change dressing daily with clean hands', 'Keep foot elevated when sitting', 'Report immediately if pain, redness increases'],
    },
    voiceNote: null,
    ashaWorker: 'Anita Kumari',
    nextAction: 'PHC visit within 3 days for debridement, follow-up in 1 week',
  },
  {
    id: 'TV-003',
    visitNumber: 3,
    date: '2024-12-28',
    displayDate: '28 Dec 2024',
    daysSinceFirst: 38,
    daysSincePrevious: 16,
    type: 'Wound Discovery',
    riskLevel: 'High',
    riskScore: 76,
    riskColor: '#ef4444',
    riskGradient: 'from-red-400 to-red-500',
    hba1c: 9.6,
    wound: {
      present: true,
      grade: 'Grade 1 Ulcer',
      width: 1.4,
      height: 1.1,
      area: 1.54,
      depth: 1.2,
      location: 'Right plantar, metatarsal head 1',
      imageVariant: 'grade1',
    },
    aiSummary: {
      headline: 'Grade 1 ulcer confirmed — 144% area increase from blister stage',
      confidence: 94.2,
      findings: [
        'Open ulcer 1.4 × 1.1 cm, area 1.54 cm² — 144% larger than pre-ulcerative blister',
        'Wound depth 1.2mm, shallow but with periwound callus 2.1mm thick',
        'Mild slough (20%) mixed with granulation tissue, no necrosis',
        'Loss of protective sensation confirmed — 3/10 monofilament sites only',
        'Peripheral pulses weak bilaterally — possible vascular compromise',
      ],
      keyChange: '+144% area, Grade 1 ulcer now confirmed',
      changeType: 'worsening',
    },
    vitals: { bp: '144/90', sugar: '204 mg/dL', temp: '37.0°C', weight: '77 kg' },
    treatment: {
      notes: 'New ulcer documented. Wound care protocol initiated per NoiSnap AI guidelines. Saline irrigation, povidone-iodine gauze, sterile dressing. Family counseled on danger signs. Referral to PHC MO Dr. Priya Sharma generated urgently.',
      medications: ['Metformin 1000mg BD (maintained)', 'Augmentin 625mg TDS × 7 days (new)', 'Cilostazol 100mg BD (new)'],
      instructions: ['Complete antibiotic course', 'Daily wound photo via NoiSnap app', 'Strict offloading — no weight on right foot', 'Blood sugar check twice daily'],
    },
    voiceNote: {
      present: true,
      duration: '2:15',
      transcript:
        'First time documenting an actual wound on Sunita ji\'s foot. Found a small open area on the bottom of her right foot near the big toe joint. She didn\'t even know it was there because she cannot feel that area properly. The AI scan says it is Grade 1 ulcer. She is worried about the cost of treatment but I told her PHC visit is free.',
      tags: ['First wound', 'Neuropathy', 'Cost concern'],
    },
    ashaWorker: 'Anita Kumari',
    nextAction: 'PHC assessment within 24-48h, daily ASHA visits',
  },
  {
    id: 'TV-004',
    visitNumber: 4,
    date: '2025-01-14',
    displayDate: '14 Jan 2025 — Today',
    daysSinceFirst: 55,
    daysSincePrevious: 17,
    type: 'Urgent Follow-up',
    riskLevel: 'Critical',
    riskScore: 91,
    riskColor: '#dc2626',
    riskGradient: 'from-red-500 to-red-600',
    hba1c: 10.1,
    wound: {
      present: true,
      grade: 'Grade 2 Ulcer',
      width: 2.1,
      height: 1.8,
      area: 3.78,
      depth: 3.0,
      location: 'Right plantar, metatarsal head 1',
      imageVariant: 'grade2',
    },
    aiSummary: {
      headline: 'Critical progression — Grade 2 ulcer, 145% growth in 17 days',
      confidence: 96.4,
      findings: [
        'Grade 2 ulcer 2.1 × 1.8 cm, area 3.78 cm² — 145% increase from Grade 1 (1.54 → 3.78)',
        'Depth now 3.0mm (was 1.2mm) — deeper tissue involvement, risk of osteomyelitis',
        'Periulcer maceration 0.6cm spread — new finding since last visit',
        'Erythema 2.4cm circumferentially, yellowish seropurulent exudate — possible cellulitis',
        'Wound bed: 35% granulation, 40% slough, 15% necrotic, 10% exposed subcutaneous',
        'Bilateral edema worsening — vascular compromise likely',
      ],
      keyChange: '+145% area, +150% depth, maceration new — Grade 2',
      changeType: 'worsening',
    },
    vitals: { bp: '148/92', sugar: '218 mg/dL', temp: '37.2°C', weight: '78 kg' },
    treatment: {
      notes: 'Urgent follow-up — wound significantly worsened. Patient reports pain 7/10, difficulty walking 5 days, foul odor. Dressing soiled. Cleaned with saline, fresh dressing. Urgent referral to SMS Hospital wound specialist generated. Family counseled — needs hospital visit within 24h.',
      medications: ['Metformin 1000mg BD', 'Augmentin 625mg TDS (continue)', 'Ciprofloxacin 500mg BD (consider if no improvement)', 'Pantoprazole 40mg OD'],
      instructions: ['Immediate hospital referral — within 24 hours', 'Total offloading — wheelchair or non-weight bearing', 'Do not apply any home remedies', 'Carry all previous reports and NoiSnap AI printout'],
    },
    voiceNote: {
      present: true,
      duration: '1:42',
      transcript:
        'Patient Sunita Sharma visited today for wound check. The ulcer on her right foot has gotten bigger since last visit. She says the pain has increased significantly over the past week and she is having difficulty walking. The wound had a bad smell when I removed the dressing. I cleaned it and applied fresh dressing. She also mentioned her sugar levels have been very high lately because she ran out of Metformin for three days.',
      tags: ['Wound progression', 'Medication gap', 'Urgent'],
    },
    ashaWorker: 'Anita Kumari',
    nextAction: 'Urgent SMS Hospital referral — Dr. Manoj Agarwal, Plastic Surgery, within 24h',
  },
];

export const timelineConclusion = {
  patientName: 'Sunita Sharma',
  totalDays: 55,
  visitsAnalyzed: 4,
  overallTrajectory: 'Rapid deterioration' as const,
  startRisk: 48,
  endRisk: 91,
  riskChange: 43,
  woundGrowth: {
    from: 0,
    to: 3.78,
    growthRate: 0.069, // avg per day from first wound
    doublingTime: 11,
  },
  hba1cTrend: {
    from: 9.0,
    to: 10.1,
    change: '+1.1%',
    status: 'worsening' as const,
  },
  keyInsights: [
    'Wound progressed from no ulcer to Grade 2 in just 55 days — rapid trajectory indicates aggressive disease',
    'Callus was early warning sign — 40% thickness increase in first 22 days should have triggered earlier intervention',
    'Medication gaps (3-day Metformin shortage) correlated with HbA1c spike from 9.0% to 10.1%',
    'Patient unaware of wound due to severe neuropathy (3/10 monofilament) — highlights need for proactive screening',
    'Peripheral vascular assessment still pending — ABI test recommended urgently',
  ],
  aiPrediction: {
    withoutIntervention: 'Grade 3 ulcer (4.8-5.2 cm², depth 5-6mm) within 10-14 days. 68% probability of osteomyelitis within 3 weeks. 24% amputation risk if untreated for 6 weeks.',
    withIntervention: 'With specialist care, offloading, and culture-directed antibiotics, 78% probability of healing to Grade 1 within 3-4 weeks. Complete closure possible in 8-12 weeks with optimal glycemic control.',
    healingProbability: 78,
  },
  recommendations: {
    immediate: [
      'SMS Hospital referral within 24h — wound care specialist Dr. Manoj Agarwal',
      'Total contact cast offloading — strict non-weight bearing',
      'Wound culture before changing antibiotics — rule out MRSA',
      'Vascular: ABI, toe pressure, possible Doppler',
    ],
    longTerm: [
      'Custom offloading footwear after healing — prevent recurrence',
      'Intensive diabetes education — address medication adherence',
      'Monthly screening for contralateral foot — bilateral risk',
      'Family counseling — foot care, diet, medication compliance',
    ],
  },
};
