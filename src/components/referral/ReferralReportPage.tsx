import { useState, useRef } from 'react';
import {
  ArrowLeft,
  Download,
  Printer,
  MapPin,
  Phone,
  Building2,
  Calendar,
  ShieldCheck,
  QrCode,
  FileCheck,
  AlertTriangle,
  Clock,
  User,
  HeartPulse,
  Brain,
  FileText,
  Copy,
  Verified,
  Stethoscope,
} from 'lucide-react';
import { patientProfile } from '../../data/patientDetailData';
import { aiAnalysisData } from '../../data/aiAnalysisData';
import { timelineConclusion } from '../../data/timelineData';

interface ReferralReportPageProps {
  onBack: () => void;
  onViewTimeline?: () => void;
  onViewPatient?: () => void;
}

export default function ReferralReportPage({ onBack }: ReferralReportPageProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const referral = aiAnalysisData.referral;
  const data = aiAnalysisData;
  const today = new Date('2025-01-15');
  const referralId = `REF-SMS-${today.getFullYear()}-01427`;
  const reportDate = today.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      window.print();
      setIsDownloading(false);
    }, 400);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://noisnap.ai/verify/${referralId}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      {/* Top action bar - not printed */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200 print:hidden">
        <div className="max-w-[960px] mx-auto px-4 lg:px-6 h-[68px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2.5 rounded-xl text-gray-500 hover:text-gray-800 hover:bg-gray-100 border border-transparent hover:border-gray-200 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="hidden sm:block w-px h-6 bg-gray-200" />
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-medical-600 to-emerald-500 flex items-center justify-center">
                <FileCheck className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-[13px] font-bold text-gray-900 leading-none">Referral Document</p>
                <p className="text-[11px] text-gray-400 mt-0.5">{referralId} • {reportDate}</p>
              </div>
            </div>
            <span className="inline-flex sm:hidden text-[12px] font-bold text-gray-900">{referralId}</span>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={handleCopyLink} className="hidden sm:flex items-center gap-2 px-3 py-2.5 text-[13px] font-semibold text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <Copy className="w-4 h-4" />
              {copied ? 'Copied!' : 'Copy Link'}
            </button>
            <button onClick={() => window.print()} className="p-2.5 sm:px-4 sm:py-2.5 rounded-xl text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-2 text-[13px] font-semibold">
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="flex items-center gap-2 px-4 lg:px-5 py-2.5 text-[13px] font-bold text-white bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-60"
            >
              {isDownloading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Download className="w-4 h-4" />}
              <span className="hidden sm:inline">{isDownloading ? 'Preparing...' : 'Download PDF'}</span>
              <span className="sm:hidden">PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Document */}
      <div className="px-3 lg:px-6 py-6 lg:py-10">
        <div ref={reportRef} className="max-w-[860px] mx-auto bg-white rounded-[16px] lg:rounded-[20px] shadow-[0_8px_40px_rgba(0,0,0,0.08)] border border-gray-200 overflow-hidden print:shadow-none print:border-none print:rounded-none">

          {/* Hospital Letterhead */}
          <div className="relative">
            {/* Top color bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-medical-600 via-violet-600 to-emerald-500" />

            <div className="px-6 lg:px-10 pt-7 pb-6">
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-medical-600 to-emerald-500 flex items-center justify-center shadow-md flex-shrink-0">
                    <span className="text-white font-extrabold text-[20px] tracking-tight">SMS</span>
                  </div>
                  <div>
                    <h1 className="text-[17px] lg:text-[19px] font-extrabold text-gray-900 leading-tight tracking-tight">
                      SMS MEDICAL COLLEGE & HOSPITAL, JAIPUR
                    </h1>
                    <p className="text-[11px] font-semibold text-medical-700 tracking-widest uppercase mt-0.5">Government of Rajasthan • Department of Plastic & Reconstructive Surgery</p>
                    <p className="text-[12px] text-gray-500 mt-1 leading-snug">
                      Diabetic Foot Clinic • JLN Marg, Jaipur – 302004 • +91 141-251-1234 • diabeticfoot@smsmc.gov.in
                    </p>
                  </div>
                </div>

                <div className="hidden lg:flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-red-600 text-white tracking-wider animate-pulse">URGENT • 24H</span>
                    <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-gray-900 text-white tracking-wider">AI VERIFIED</span>
                  </div>
                  <p className="text-[11px] text-gray-400 font-medium">NABH Accredited • Est. 1947</p>
                </div>
              </div>

              {/* Title bar */}
              <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <h2 className="text-[22px] lg:text-[26px] font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                    Diabetic Foot Referral Report
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-medical-50 border border-medical-100 text-medical-700 text-[11px] font-bold">
                      <Brain className="w-3 h-3" />
                      AI v2.4.1
                    </span>
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-[12px] text-gray-500">
                    <span className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" />Ref: <span className="font-mono font-bold text-gray-900">{referralId}</span></span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{reportDate}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />Valid for 14 days</span>
                  </div>
                </div>

                <div className="lg:hidden flex gap-2">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-red-600 text-white">URGENT • 24H</span>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-gray-900 text-white">AI VERIFIED</span>
                </div>

                {/* QR mini in header for print */}
                <div className="hidden lg:flex items-center gap-3 p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                  <div className="w-[72px] h-[72px] bg-white rounded-lg border border-gray-200 p-1.5 grid grid-cols-6 gap-[2px]">
                    {Array.from({ length: 36 }).map((_, i) => (
                      <div key={i} className={`rounded-[1px] ${[0,1,2,6,7,12,13,14,18,19,20,24,25,30,31,2,8,20,26,32,3,9,15,21,27,33,4,10,16].includes(i) || Math.random() > 0.55 ? 'bg-gray-900' : 'bg-white'}`} />
                    ))}
                  </div>
                  <div className="text-[11px] leading-tight">
                    <p className="font-bold text-gray-900 flex items-center gap-1"><QrCode className="w-3 h-3" />Verify Report</p>
                    <p className="text-gray-500 mt-0.5">Scan to view<br/>AI analysis &<br/>patient file</p>
                    <p className="font-mono text-[10px] text-medical-600 mt-1">noisnap.ai/v/{referralId.slice(-6)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
          </div>

          {/* To / Referred By */}
          <div className="px-6 lg:px-10 py-6 grid grid-cols-1 lg:grid-cols-2 gap-6 bg-gray-50/50">
            <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3">Referred To</p>
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-violet-600 text-white flex items-center justify-center font-bold text-[15px] shadow-sm">MA</div>
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-bold text-gray-900 leading-tight">{referral.suggestedDoctor}</p>
                  <p className="text-[12px] text-violet-700 font-medium">{referral.qualification}</p>
                  <p className="text-[12px] text-gray-600 mt-1">{referral.department}</p>
                  <div className="mt-2 space-y-1">
                    <p className="text-[12px] text-gray-500 flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" />{referral.facility} • {referral.facilityType}</p>
                    <p className="text-[12px] text-gray-500 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{referral.distance} • {referral.availability}</p>
                    <p className="text-[12px] text-gray-500 flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />{referral.contactPhone}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3">Referred By (ASHA & PHC)</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[12px]">AK</div>
                  <div>
                    <p className="text-[13px] font-bold text-gray-900">Anita Kumari — ASHA Worker</p>
                    <p className="text-[11px] text-gray-500">PHC Sunderpura, Bagru Block • ID: ASHA-RJ-2147</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-medical-100 text-medical-700 flex items-center justify-center font-bold text-[12px]">PS</div>
                  <div>
                    <p className="text-[13px] font-bold text-gray-900">Dr. Priya Sharma — PHC Medical Officer</p>
                    <p className="text-[11px] text-gray-500">PHC Bagru, Jaipur • MBBS, MD Community Medicine</p>
                  </div>
                </div>
                <div className="pt-2 border-t border-gray-100 flex items-center gap-2 text-[11px] text-gray-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Verified via NoiSnap AI • {new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                </div>
              </div>
            </div>
          </div>

          {/* Patient Details */}
          <div className="px-6 lg:px-10 py-7">
            <h3 className="text-[13px] font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-lg bg-gray-900 text-white flex items-center justify-center text-[12px]">1</span>
              Patient Demographics & Clinical Profile
            </h3>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Patient Name', value: patientProfile.name, sub: `${patientProfile.id} • ${patientProfile.age}y, ${patientProfile.gender === 'F' ? 'Female' : 'Male'}` },
                { label: 'Location & Contact', value: `${patientProfile.village}, ${patientProfile.district}`, sub: `${patientProfile.phone} • ${patientProfile.aadhaarLast4 ? `Aadhaar ****${patientProfile.aadhaarLast4}` : ''}` },
                { label: 'Diabetes Profile', value: `${patientProfile.diabetesType} • ${patientProfile.yearsWithDiabetes} years`, sub: `Dx ${patientProfile.diagnosedYear} • BMI ${patientProfile.bmi} • ${patientProfile.bloodGroup}` },
                { label: 'Glycemic Status', value: `HbA1c ${patientProfile.hba1c}%`, sub: `FBS 218 mg/dL • PPBS 312 mg/dL • ${patientProfile.hba1c >= 9 ? 'Critical' : 'High'}`, critical: true },
              ].map((item) => (
                <div key={item.label} className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">{item.label}</p>
                  <p className={`text-[14px] font-bold mt-1 ${item.critical ? 'text-red-600' : 'text-gray-900'}`}>{item.value}</p>
                  <p className="text-[11px] text-gray-500 mt-1 leading-snug">{item.sub}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 p-4 rounded-2xl bg-white border border-gray-200">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Key Comorbidities & Foot History</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'HTN Stage 2', type: 'warning' },
                    { label: 'BMI 31.2 Obese', type: 'warning' },
                    { label: 'Peripheral Neuropathy Severe 3/10', type: 'critical' },
                    { label: 'CKD Stage 2', type: 'warning' },
                    { label: 'Hallux Valgus Mild', type: 'default' },
                    { label: 'IWGDF Cat 3 Active Ulcer', type: 'critical' },
                  ].map((c) => (
                    <span key={c.label} className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${c.type === 'critical' ? 'bg-red-50 text-red-700 border-red-100' : c.type === 'warning' ? 'bg-amber-50 text-amber-800 border-amber-100' : 'bg-gray-100 text-gray-700 border-gray-200'}`}>{c.label}</span>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 gap-3 text-[12px]">
                  <span className="flex items-center gap-1.5 text-gray-600"><User className="w-3.5 h-3.5" />Emergency: {patientProfile.emergencyContact}</span>
                  <span className="flex items-center gap-1.5 text-gray-600"><HeartPulse className="w-3.5 h-3.5" />Non-smoker • No alcohol • Homemaker</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-medical-50 border border-medical-100">
                <p className="text-[11px] font-bold text-medical-700 uppercase tracking-wider mb-2 flex items-center gap-1"><Stethoscope className="w-3.5 h-3.5" />Current Medications</p>
                <ul className="space-y-1.5">
                  {['Metformin 1000mg BD', 'Glimepiride 2mg OD', 'Cilostazol 100mg BD', 'Augmentin 625mg TDS (5 Jan)', 'Pantoprazole 40mg OD'].map((m) => (
                    <li key={m} className="flex items-center gap-2 text-[12px] text-gray-700"><span className="w-1 h-1 rounded-full bg-medical-500" />{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Wound Comparison Table - Hospital style */}
          <div className="px-6 lg:px-10 py-7 bg-gray-50/70 border-y border-gray-100">
            <h3 className="text-[13px] font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-lg bg-gray-900 text-white flex items-center justify-center text-[12px]">2</span>
              Wound Assessment — Previous vs Current
              <span className="ml-2 text-[10px] font-bold px-2 py-1 rounded-full bg-red-600 text-white">WORSENING • +145%</span>
            </h3>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 lg:px-5 py-3 text-[11px] font-bold uppercase tracking-wider">Parameter</th>
                    <th className="text-left px-4 py-3 text-[11px] font-bold uppercase tracking-wider">Previous • 28 Dec 2024</th>
                    <th className="text-left px-4 py-3 text-[11px] font-bold uppercase tracking-wider bg-red-600">Current • 14 Jan 2025 — TODAY</th>
                    <th className="text-left px-4 py-3 text-[11px] font-bold uppercase tracking-wider">Change</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { param: 'Ulcer Grade', prev: 'Grade 1', curr: 'Grade 2 (WIfI)', change: 'Grade ↑', critical: true },
                    { param: 'Dimensions (W × H)', prev: '1.4 × 1.1 cm', curr: '2.1 × 1.8 cm', change: '+50% W, +63% H', critical: true },
                    { param: 'Area', prev: '1.54 cm²', curr: '3.78 cm²', change: '+2.24 cm² (+145%)', critical: true },
                    { param: 'Depth (estimated)', prev: '1.2 mm', curr: '3.0 mm', change: '+1.8 mm (+150%)', critical: true },
                    { param: 'Wound Bed', prev: '20% slough, 80% granulation', curr: '40% slough, 35% granulation, 15% necrotic', change: 'Slough ↑, Necrosis new', critical: true },
                    { param: 'Periulcer Findings', prev: 'Callus 2.1mm', curr: 'Maceration 0.6cm + Erythema 2.4cm + Callus 2.8mm', change: 'Maceration NEW', critical: true },
                    { param: 'Exudate', prev: 'Minimal', curr: 'Moderate seropurulent, foul odor', change: 'Infection likely', critical: true },
                    { param: 'IWGDF Risk Score', prev: '76/100 High', curr: '91/100 Critical', change: '+15 points', critical: true },
                  ].map((row) => (
                    <tr key={row.param} className={row.critical ? 'bg-red-50/30' : ''}>
                      <td className="px-4 lg:px-5 py-3 font-semibold text-gray-900">{row.param}</td>
                      <td className="px-4 py-3 text-gray-600">{row.prev}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900 bg-red-50/50">{row.curr}</td>
                      <td className="px-4 py-3"><span className={`inline-flex px-2 py-1 rounded-full text-[11px] font-bold border ${row.critical ? 'bg-red-100 text-red-700 border-red-200' : 'bg-amber-50 text-amber-700 border-amber-100'}`}>{row.change}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-100 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-[12px] text-amber-800 leading-relaxed">
                <span className="font-bold">AI longitudinal comparison:</span> Daily growth rate 0.132 cm²/day exceeds critical threshold (0.08 cm²/day). Without intervention, model predicts Grade 3 ulcer (4.8–5.2 cm²) within 10–14 days.
              </p>
            </div>
          </div>

          {/* AI Progression + Risk */}
          <div className="px-6 lg:px-10 py-7 grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3">
              <h3 className="text-[13px] font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2 mb-4">
                <span className="w-6 h-6 rounded-lg bg-gray-900 text-white flex items-center justify-center text-[12px]">3</span>
                AI Progression Summary
                <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-medical-600 text-white">96.4% CONFIDENCE</span>
              </h3>

              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-medical-50 to-emerald-50/30 border border-medical-100">
                  <p className="text-[13px] font-bold text-gray-900 flex items-center gap-2"><Brain className="w-4 h-4 text-medical-600" />Primary Assessment</p>
                  <p className="text-[13px] text-gray-700 leading-relaxed mt-2">
                    Right plantar ulcer Grade 1 → Grade 2 progression over 17 days with 145% area increase (1.54 → 3.78 cm²) and 150% depth increase (1.2 → 3.0 mm). Wound bed shows 40% slough suggesting biofilm formation.
                    Periulcer maceration is new finding indicating moisture imbalance. Erythema 2.4 cm circumferentially with seropurulent exudate suggests early cellulitis.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Growth Rate', value: '0.132 cm²/day', sub: '65% above critical', color: 'text-red-600 bg-red-50 border-red-100' },
                    { label: 'Doubling Time', value: '~11 days', sub: 'Without Rx', color: 'text-orange-600 bg-orange-50 border-orange-100' },
                    { label: 'Model', value: 'v2.4.1', sub: '98.2% IWGDF accuracy', color: 'text-medical-700 bg-medical-50 border-medical-100' },
                    { label: 'Processing', value: '3240 ms', sub: 'On-device Edge AI', color: 'text-emerald-700 bg-emerald-50 border-emerald-100' },
                  ].map((m) => (
                    <div key={m.label} className={`p-3 rounded-xl border ${m.color}`}>
                      <p className="text-[11px] font-bold uppercase tracking-wider opacity-70">{m.label}</p>
                      <p className="text-[15px] font-extrabold mt-1">{m.value}</p>
                      <p className="text-[11px] opacity-70 mt-0.5">{m.sub}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Key AI Findings (7 features)</p>
                  <div className="space-y-2">
                    {[
                      { f: 'Ulcer boundary expansion', imp: 96, desc: '50% margin extension', conf: 98.2 },
                      { f: 'Exudate purulent', imp: 88, desc: 'Possible infection', conf: 91.4 },
                      { f: 'Periulcer erythema 2.4cm', imp: 84, desc: 'Inflammatory response', conf: 89.7 },
                      { f: 'Depth progression', imp: 82, desc: '1.2→3.0mm deeper tissue', conf: 87.3 },
                    ].map((feat) => (
                      <div key={feat.f} className="flex items-center gap-3 p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                        <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold text-white ${feat.imp >= 90 ? 'bg-red-500' : 'bg-orange-500'}`}>{feat.imp}</span>
                        <div className="flex-1 min-w-0"><p className="text-[13px] font-semibold text-gray-900 truncate">{feat.f}</p><p className="text-[11px] text-gray-500">{feat.desc} • {feat.conf}% conf</p></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-[13px] font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-red-600 text-white flex items-center justify-center text-[12px]">4</span>
                Risk Level & Urgency
              </h3>

              <div className="p-5 rounded-2xl bg-gradient-to-br from-red-600 to-red-700 text-white shadow-lg shadow-red-600/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest opacity-80">Overall Risk Level</p>
                    <p className="text-[32px] font-extrabold leading-none mt-1">{data.riskAssessment.overallScore}/100</p>
                    <p className="text-[13px] font-bold mt-1 bg-white/20 inline-flex px-2.5 py-1 rounded-full">{data.riskAssessment.overallLevel} • Grade 2 Worsening</p>
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center backdrop-blur-sm">
                    <AlertTriangle className="w-8 h-8 text-white" />
                  </div>
                </div>
                <p className="text-[12px] text-red-100 mt-3 leading-relaxed">{data.riskAssessment.iwgdfCategory}</p>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    { k: 'Ulcer', v: '92' },
                    { k: 'Neuropathy', v: '88' },
                    { k: 'Vascular', v: '74' },
                  ].map((b) => (
                    <div key={b.k} className="text-center p-2 rounded-xl bg-white/10 border border-white/10"><p className="text-[11px] opacity-70">{b.k}</p><p className="text-[16px] font-bold">{b.v}</p></div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                <p className="text-[12px] font-bold text-amber-900 flex items-center gap-2"><Clock className="w-4 h-4" />Urgency Assessment</p>
                <p className="text-[12px] text-amber-800 mt-2 leading-relaxed">
                  <span className="font-bold">URGENT referral within 24 hours.</span> AI predicts 68% osteomyelitis risk within 3 weeks if untreated, 24% amputation risk at 6 weeks. Growth rate critical.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-gray-200">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3">Recommended Actions (Immediate)</p>
                <div className="space-y-2">
                  {data.recommendations.immediate.slice(0, 3).map((a, i) => (
                    <div key={i} className="flex gap-2 text-[12px] text-gray-700 leading-snug">
                      <span className="w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                      <span>{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Referral Destination */}
          <div className="mx-6 lg:mx-10 mb-8 p-5 lg:p-6 rounded-[20px] bg-gradient-to-br from-violet-600 to-medical-700 text-white shadow-xl shadow-violet-600/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/10 rounded-full blur-3xl" />
            <div className="relative flex flex-col lg:flex-row gap-6 justify-between">
              <div className="flex-1">
                <h3 className="text-[13px] font-extrabold uppercase tracking-wider flex items-center gap-2 opacity-90">
                  <span className="w-6 h-6 rounded-lg bg-white text-violet-700 flex items-center justify-center text-[12px]">5</span>
                  Referral Destination
                </h3>
                <div className="mt-4 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white text-violet-700 flex items-center justify-center font-bold shadow-sm">MA</div>
                  <div>
                    <p className="text-[18px] font-bold leading-tight">{referral.suggestedDoctor}</p>
                    <p className="text-[12px] opacity-80">{referral.qualification}</p>
                    <p className="text-[13px] font-semibold mt-2 flex items-center gap-2"><Building2 className="w-4 h-4" />{referral.facility}</p>
                    <p className="text-[12px] opacity-80 mt-1">{referral.department}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-semibold flex items-center gap-1.5"><MapPin className="w-3 h-3" />{referral.distance}</span>
                      <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-semibold flex items-center gap-1.5"><Clock className="w-3 h-3" />{referral.availability}</span>
                      <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-semibold flex items-center gap-1.5"><Phone className="w-3 h-3" />{referral.contactPhone}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:w-[280px] p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-wider opacity-70">Transport & Support</p>
                <p className="text-[13px] mt-2 leading-relaxed">Wheelchair needed • Family escort required • Free at Govt hospital • Private consult ~₹800 • Transport assistance requested</p>
                <div className="mt-4 p-3 rounded-xl bg-white text-gray-900">
                  <p className="text-[11px] font-bold text-gray-500 uppercase">Next Steps for Family</p>
                  <p className="text-[12px] font-medium mt-1">Carry: Aadhaar, previous reports, NoiSnap printout, current medicines, fasting not required</p>
                </div>
              </div>
            </div>
          </div>

          {/* Signatures + QR + Footer */}
          <div className="px-6 lg:px-10 pb-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Signatures */}
              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { role: 'ASHA Worker', name: 'Anita Kumari', id: 'ASHA-RJ-2147', date: reportDate },
                  { role: 'PHC Medical Officer', name: 'Dr. Priya Sharma', id: 'MBBS, MD', date: reportDate },
                  { role: 'AI Verification', name: 'NoiSnap AI v2.4.1', id: `Conf ${data.riskAssessment.confidence}%`, date: new Date(data.analysisTimestamp).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) },
                ].map((sig) => (
                  <div key={sig.role} className="text-center">
                    <div className="h-[60px] border-b border-gray-300 border-dashed flex items-end justify-center pb-2">
                      <span className="text-[20px] font-serif italic text-gray-400">{sig.name.split(' ')[0]}</span>
                    </div>
                    <p className="text-[12px] font-bold text-gray-900 mt-2">{sig.name}</p>
                    <p className="text-[11px] text-gray-500">{sig.role}</p>
                    <p className="text-[10px] text-gray-400 font-mono">{sig.id} • {sig.date}</p>
                  </div>
                ))}
              </div>

              {/* QR Verification */}
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 flex items-center gap-4">
                <div className="w-[110px] h-[110px] bg-white rounded-xl border border-gray-200 p-2 grid grid-cols-7 gap-[2px] flex-shrink-0 shadow-sm">
                  {Array.from({ length: 49 }).map((_, i) => {
                    const isBorder = [0,1,2,3,4,5,6,7,13,14,20,21,27,28,34,35,41,42,43,44,45,46,47,48].includes(i) || i % 8 === 0 || i % 8 === 7;
                    const isCenter = [18,19,20,25,26,27,32,33,34].includes(i);
                    const randomFill = Math.random() > 0.58;
                    return <div key={i} className={`rounded-[1px] ${isBorder || isCenter || randomFill ? 'bg-gray-900' : 'bg-white'}`} />;
                  })}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-bold text-gray-900 flex items-center gap-1.5"><Verified className="w-4 h-4 text-medical-600" />Verify Authenticity</p>
                  <p className="text-[11px] text-gray-500 mt-1 leading-snug">Scan QR to view full AI analysis, wound images, and patient timeline. Secure verification via NoiSnap network.</p>
                  <p className="text-[10px] font-mono text-medical-600 mt-2 bg-medical-50 border border-medical-100 px-2 py-1 rounded-lg inline-block">https://noisnap.ai/v/{referralId.slice(-6).toLowerCase()}</p>
                  <div className="mt-2 flex items-center gap-2 text-[10px] text-gray-400">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" />
                    Encrypted • HIPAA • Govt Verified
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col lg:flex-row justify-between gap-4 text-[11px] text-gray-400">
              <div className="space-y-1">
                <p className="flex items-center gap-1.5"><FileCheck className="w-3 h-3" />This is a computer-generated referral letter verified by NoiSnap AI v2.4.1 (98.2% IWGDF accuracy). Does not replace clinical judgment.</p>
                <p>Generated at PHC Sunderpura • Bagru, Jaipur • ASHA: Anita Kumari • Report ID: {referralId} • For emergency call 108 / PHC +91 141-xxxx</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />Live • Verified • {timelineConclusion.totalDays} days tracked</span>
              </div>
            </div>
          </div>
        </div>

        {/* Print hint */}
        <div className="max-w-[860px] mx-auto mt-6 px-4 print:hidden">
          <div className="p-4 rounded-2xl bg-medical-50 border border-medical-100 flex items-start gap-3">
            <Printer className="w-5 h-5 text-medical-600 flex-shrink-0 mt-0.5" />
            <div className="text-[12px] text-medical-800 leading-relaxed">
              <span className="font-bold">Presentation tip:</span> Click Download PDF for print-optimized A4 layout. QR code links to live patient file. This document is designed to look like an official SMS Hospital referral with Govt of Rajasthan letterhead — ready for hackathon demo.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
