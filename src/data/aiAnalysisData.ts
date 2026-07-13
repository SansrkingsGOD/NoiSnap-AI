export interface WoundMeasurement {
  label: string;
  previous: string;
  current: string;
  change: string;
  trend: 'up' | 'down' | 'stable' | 'worsening' | 'improving';
}

export interface ProgressionMetric {
  name: string;
  previousValue: number;
  currentValue: number;
  unit: string;
  changePercent: number;
  status: 'critical' | 'warning' | 'stable' | 'good';
}

export interface ExplainableFeature {
  feature: string;
  importance: number;
  description: string;
  detected: boolean;
  confidence: number;
}

export const aiAnalysisData = {
  patientId: 'PT-002',
  patientName: 'Sunita Sharma',
  analysisId: 'ANL-2025-01-14-001',
  modelVersion: 'NoiSnap AI v2.4.1',
  analysisTimestamp: '2025-01-14T14:32:18',
  processingTimeMs: 3240,

  images: {
    previous: {
      date: '2024-12-28',
      riskScore: 76,
      riskLevel: 'High' as const,
      label: '28 Dec 2024',
      measurements: {
        width: 1.4,
        height: 1.1,
        area: 1.54,
        depth: 1.2,
      },
      aiConfidence: 94.2,
      capturedBy: 'Anita Kumari (ASHA)',
      location: 'Right plantar, metatarsal head 1',
    },
    current: {
      date: '2025-01-14',
      riskScore: 91,
      riskLevel: 'Critical' as const,
      label: '14 Jan 2025 — Today',
      measurements: {
        width: 2.1,
        height: 1.8,
        area: 3.78,
        depth: 3.0,
      },
      aiConfidence: 96.4,
      capturedBy: 'Anita Kumari (ASHA)',
      location: 'Right plantar, metatarsal head 1',
    },
  },

  progression: {
    daysBetween: 17,
    areaChange: {
      absolute: 2.24,
      percent: 145.5,
      trend: 'worsening' as const,
    },
    depthChange: {
      absolute: 1.8,
      percent: 150,
      trend: 'worsening' as const,
    },
    riskScoreChange: {
      absolute: 15,
      percent: 19.7,
      trend: 'worsening' as const,
    },
    dailyGrowthRate: 0.132, // cm² per day
    projectedWorsening: 'Without intervention, AI predicts Grade 3 ulcer (4.8-5.2 cm²) within 10-14 days',
  },

  measurements: [
    { label: 'Wound Area', previous: '1.54 cm²', current: '3.78 cm²', change: '+145.5%', trend: 'worsening' },
    { label: 'Max Width', previous: '1.4 cm', current: '2.1 cm', change: '+50.0%', trend: 'worsening' },
    { label: 'Max Height', previous: '1.1 cm', current: '1.8 cm', change: '+63.6%', trend: 'worsening' },
    { label: 'Depth (est.)', previous: '1.2 mm', current: '3.0 mm', change: '+150%', trend: 'worsening' },
    { label: 'Periulcer Erythema', previous: '0.8 cm', current: '2.4 cm', change: '+200%', trend: 'worsening' },
    { label: 'Callus Thickness', previous: '1.2 mm', current: '2.8 mm', change: '+133%', trend: 'worsening' },
  ] as WoundMeasurement[],

  riskAssessment: {
    overallLevel: 'Critical' as const,
    overallScore: 91,
    iwgdfCategory: 'IWGDF Risk Category 3 — Active ulcer with peripheral neuropathy and deformity',
    confidence: 96.4,
    breakdown: [
      { factor: 'Ulcer Severity', score: 92, weight: 30 },
      { factor: 'Neuropathy', score: 88, weight: 25 },
      { factor: 'Vascular Status', score: 74, weight: 20 },
      { factor: 'Glycemic Control', score: 91, weight: 15 },
      { factor: 'Infection Signs', score: 78, weight: 10 },
    ],
    trend: [
      { date: '2024-08', score: 42 },
      { date: '2024-09', score: 51 },
      { date: '2024-10', score: 58 },
      { date: '2024-11', score: 65 },
      { date: '2024-12-28', score: 76 },
      { date: '2025-01-14', score: 91 },
    ],
  },

  segmentation: {
    ulcerGrade: 'Grade 2 (WIfI classification)',
    woundBedTissue: [
      { type: 'Granulation tissue', percent: 35, color: '#ef4444' },
      { type: 'Slough', percent: 40, color: '#f59e0b' },
      { type: 'Necrotic tissue', percent: 15, color: '#1f2937' },
      { type: 'Exposed subcutaneous', percent: 10, color: '#fbbf24' },
    ],
    periWoundFindings: [
      'Maceration on superior wound edge — 0.6 cm spread',
      'Erythema extending 2.4 cm circumferentially',
      'Callus formation on medial and lateral margins',
      'Moderate amount of yellowish seropurulent exudate',
    ],
  },

  explainableFeatures: [
    { feature: 'Ulcer boundary expansion', importance: 96, description: 'Wound margins extended 50% from previous scan', detected: true, confidence: 98.2 },
    { feature: 'Exudate characteristics', importance: 88, description: 'Yellowish seropurulent discharge indicates possible infection', detected: true, confidence: 91.4 },
    { feature: 'Periulcer erythema', importance: 84, description: '2.4cm erythematous halo suggests inflammatory response', detected: true, confidence: 89.7 },
    { feature: 'Depth progression', importance: 82, description: 'Depth increased from 1.2mm to 3.0mm — deeper tissue involvement', detected: true, confidence: 87.3 },
    { feature: 'Callus overgrowth', importance: 68, description: 'Thickened callus indicates chronic pressure loading', detected: true, confidence: 94.1 },
    { feature: 'Tissue color shift', importance: 64, description: 'Shift from pink granulation to yellow-brown slough', detected: true, confidence: 85.6 },
    { feature: 'Vascular blanching', importance: 58, description: 'Delayed capillary refill in periwound area', detected: true, confidence: 78.2 },
  ] as ExplainableFeature[],

  recommendations: {
    immediate: [
      'Urgent referral to Wound Care Specialist — Dr. Manoj Agarwal, SMS Hospital, Jaipur — within 24 hours',
      'Start empiric antibiotics: Continue Augmentin 625mg TDS, consider adding Ciprofloxacin 500mg BD if no improvement in 48h',
      'Offloading: Total contact cast or irremovable walker — strict non-weight bearing on right foot',
      'Daily wound care: Normal saline irrigation, avoid hydrogen peroxide, sterile dressing with iodine gauze',
    ],
    shortTerm: [
      'Vascular assessment: Ankle-brachial index (ABI) and toe pressure measurement',
      'Wound culture: Swab for C&S before changing antibiotic regime',
      'Glycemic optimization: Consider referral to Diabetologist for insulin intensification — HbA1c 10.1% is critical',
      'Pressure mapping: Refer to orthotist for custom footwear fabrication after wound heals',
    ],
    monitoring: [
      'Daily photo documentation via NoiSnap AI to track healing',
      'Temperature monitoring of periwound skin with infrared thermometer',
      'Blood sugar logs — 4 times daily (fasting, 2h post-meal x2, bedtime)',
      'Weekly ASHA worker visits until specialist review, then as per specialist guidance',
    ],
  },

  referral: {
    type: 'Wound Care Specialist',
    priority: 'Urgent' as const,
    suggestedDoctor: 'Dr. Manoj Agarwal',
    qualification: 'MS, MCh (Plastic Surgery), Fellowship in Diabetic Foot',
    facility: 'SMS Hospital, Jaipur',
    facilityType: 'Tertiary Care — Government Medical College',
    distance: '18 km from Bagru',
    department: 'Department of Plastic & Reconstructive Surgery — Diabetic Foot Clinic',
    availability: 'Mon, Wed, Fri — 9 AM to 1 PM',
    contactPhone: '+91 141-xxxx-xxxx',
    reason:
      'Grade 2 ulcer with rapid progression (50% area increase in 17 days), depth increase to 3mm, signs of periwound infection. AI model predicts high risk of progression to Grade 3 ulcer within 10-14 days without advanced wound care intervention. Patient requires specialist assessment, possible debridement, vascular evaluation, and culture-directed antibiotic therapy.',
    aiJustification: [
      'Wound area growth rate: 0.132 cm²/day — exceeds critical threshold of 0.08 cm²/day',
      'Depth progression into subcutaneous tissue — risk of osteomyelitis if untreated',
      'Presence of slough (40%) and necrotic tissue indicates biofilm formation',
      'Poor glycemic control (HbA1c 10.1%) impairs healing capacity by 65% (AI estimate)',
      'Patient has 3 major risk factors: peripheral neuropathy (severe), foot deformity (hallux valgus), and poor glycemic control',
    ],
    transportNeeded: true,
    escortNeeded: true,
    estimatedCost: 'Free at SMS (government hospital) — private consult approx ₹800',
  },
};
