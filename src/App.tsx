import { useState } from 'react';
import {
  CalendarDays,
  MapPin,
  Wifi,
  Footprints,
  AlertTriangle,
  CheckCircle2,
  ArrowLeft,
  Brain,
  Sparkles,
  Activity,
  ShieldCheck,
  Clock,
  Camera,
  FileText,
  Mic,
  Pill,
  GitBranch,
  Layers,
  Play,
  Pause,
  ArrowRight,
  HeartPulse,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Impact from './components/Impact';
import Footer from './components/Footer';

import Sidebar from './components/dashboard/Sidebar';
import DashboardTopNav from './components/dashboard/DashboardTopNav';
import StatCards from './components/dashboard/StatCards';
import PatientsTable from './components/dashboard/PatientsTable';
import RiskChart from './components/dashboard/RiskChart';
import FollowUpSchedule from './components/dashboard/FollowUpSchedule';
import AIAlerts from './components/dashboard/AIAlerts';

import PatientProfileCard from './components/patient/PatientProfileCard';
import WoundComparison from './components/patient/WoundComparison';
import AISummaryCard from './components/patient/AISummaryCard';
import PatientTimeline from './components/patient/PatientTimeline';
import MedicalHistoryCard from './components/patient/MedicalHistory';
import VisitHistory from './components/patient/VisitHistory';
import VoiceNotesCard from './components/patient/VoiceNotes';
import TreatmentNotesCard from './components/patient/TreatmentNotes';
import ReferralStatusCard from './components/patient/ReferralStatus';

import WoundCaptureCard from './components/record-visit/WoundCaptureCard';
import SymptomsCard from './components/record-visit/SymptomsCard';
import VoiceNoteRecorder from './components/record-visit/VoiceNoteRecorder';
import PreviousVisitPreview from './components/record-visit/PreviousVisitPreview';

import ComparisonSlider from './components/ai-analysis/ComparisonSlider';
import RiskOverview from './components/ai-analysis/RiskOverview';
import ProgressionMetrics from './components/ai-analysis/ProgressionMetrics';
import ExplainableSection from './components/ai-analysis/ExplainableSection';
import ActionReferral from './components/ai-analysis/ActionReferral';

import ReferralReportPage from './components/referral/ReferralReportPage';

import { patientProfile } from './data/patientDetailData';
import { aiAnalysisData } from './data/aiAnalysisData';
import { timelineVisits, timelineConclusion } from './data/timelineData';
import { patients } from './data/mockData';

type AppView = 'landing' | 'dashboard' | 'patient-detail' | 'record-visit' | 'ai-analysis' | 'patient-timeline' | 'referral-report';

export default function App() {
  const [view, setView] = useState<AppView>('landing');
  const [selectedPatientId, setSelectedPatientId] = useState('PT-002');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'wounds' | 'timeline' | 'medical' | 'visits' | 'voice' | 'treatment' | 'referrals'>('overview');
  const [timelineExpanded, setTimelineExpanded] = useState<string | null>(timelineVisits[3].id);
  const [playingVoice, setPlayingVoice] = useState<string | null>(null);

  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [symptoms, setSymptoms] = useState('• Increased pain at wound site, rating 7/10\n• Yellowish discharge observed');
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [analysisState, setAnalysisState] = useState<'idle' | 'analyzing' | 'complete'>('idle');
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [aiTab, setAiTab] = useState<'analysis' | 'comparison' | 'explainable' | 'actions'>('analysis');

  const navigate = (v: AppView, patientId?: string) => {
    if (patientId) setSelectedPatientId(patientId);
    setView(v);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSidebarOpen(false);
  };

  const handleAnalyze = () => {
    if (!capturedImage) return;
    setAnalysisState('analyzing');
    setAnalysisProgress(0);
    const interval = setInterval(() => {
      setAnalysisProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setAnalysisState('complete');
          return 100;
        }
        return prev + Math.random() * 14 + 3;
      });
    }, 260);
  };

  const sidebarActive = (() => {
    switch (view) {
      case 'dashboard': return 'dashboard';
      case 'patient-detail': return 'patients';
      case 'record-visit': return 'schedule';
      case 'ai-analysis': return 'ai-analysis';
      case 'patient-timeline':
      case 'referral-report': return 'reports';
      default: return 'dashboard';
    }
  })();

  const handleSidebarNav = (id: string) => {
    switch (id) {
      case 'dashboard': navigate('dashboard'); break;
      case 'patients': navigate('patient-detail', selectedPatientId); break;
      case 'schedule': navigate('record-visit', selectedPatientId); break;
      case 'ai-analysis': navigate('ai-analysis', selectedPatientId); break;
      case 'reports': navigate('patient-timeline', selectedPatientId); break;
      case 'alerts': navigate('patient-detail', 'PT-002'); break;
      default: break;
    }
  };

  const Breadcrumb = ({ items }: { items: { label: string; view?: AppView; active?: boolean }[] }) => (
    <div className="flex items-center gap-2 text-[13px] overflow-x-auto scrollbar-hide">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2 whitespace-nowrap">
          {i > 0 && <span className="text-gray-300 font-light">/</span>}
          {item.view ? (
            <button onClick={() => navigate(item.view!)} className={`font-medium tracking-tight transition-colors ${item.active ? 'text-gray-900 font-semibold' : 'text-gray-400 hover:text-medical-600'}`}>
              {item.label}
            </button>
          ) : (
            <span className={`${item.active ? 'text-gray-900 font-semibold tracking-tight' : 'text-gray-400'}`}>{item.label}</span>
          )}
        </span>
      ))}
    </div>
  );

  const Stepper = () => {
    const steps: { id: AppView; label: string; icon: string }[] = [
      { id: 'landing', label: 'Landing', icon: '🌐' },
      { id: 'dashboard', label: 'Dashboard', icon: '📊' },
      { id: 'patient-detail', label: 'Patient', icon: '🩺' },
      { id: 'record-visit', label: 'Record', icon: '📸' },
      { id: 'ai-analysis', label: 'AI Analysis', icon: '🧠' },
      { id: 'patient-timeline', label: 'Timeline', icon: '⏳' },
      { id: 'referral-report', label: 'Referral', icon: '📄' },
    ];
    const currentIdx = steps.findIndex(s => s.id === view);
    return (
      <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white border border-gray-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        {steps.map((s, i) => {
          const isActive = s.id === view;
          const isPast = i < currentIdx;
          return (
            <div key={s.id} className="flex items-center gap-1.5">
              <button
                onClick={() => navigate(s.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-tight transition-all duration-200 ${
                  isActive ? 'bg-gray-900 text-white shadow-sm' :
                  isPast ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                  s.id === 'landing' ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' :
                  'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="text-[12px]">{s.icon}</span> {s.label}
              </button>
              {i < steps.length - 1 && <div className={`w-3 h-px ${i < currentIdx ? 'bg-emerald-300' : 'bg-gray-200'}`} />}
            </div>
          );
        })}
      </div>
    );
  };

  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-white text-gray-900 antialiased">
        <Navbar onNavigateToDashboard={() => navigate('dashboard')} />
        <Hero onNavigateToDashboard={() => navigate('dashboard')} />
        <Problem />
        <HowItWorks />
        <Features />
        <Impact />
        <Footer />
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-full bg-gray-900 text-white text-[12.5px] font-medium shadow-[0_8px_24px_rgba(0,0,0,0.18)] border border-white/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Presentation Ready • 7 screens • Click to explore
          </div>
          <button
            onClick={() => navigate('dashboard')}
            className="group px-6 py-[13px] text-[13.5px] font-bold text-white bg-gray-900 rounded-[14px] shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.22)] hover:-translate-y-0.5 transition-all flex items-center gap-2"
          >
            Enter Prototype
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
          </button>
        </div>
      </div>
    );
  }

  if (view === 'referral-report') {
    return <ReferralReportPage onBack={() => navigate('ai-analysis', selectedPatientId)} />;
  }

  return (
    <div className="min-h-screen bg-[#f8f9fb] font-sans antialiased">
      <Sidebar open={sidebarOpen} activeView={sidebarActive} onChangeView={handleSidebarNav} />
      <div className="lg:ml-[272px] min-h-screen flex flex-col">
        <DashboardTopNav sidebarOpen={sidebarOpen} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        <div className="px-4 lg:px-8 pt-4 pb-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <Breadcrumb
            items={[
              { label: 'Dashboard', view: 'dashboard' },
              ...(view !== 'dashboard' ? [{ label: patients.find(p => p.id === selectedPatientId)?.name || 'Sunita Sharma', view: 'patient-detail' as AppView }] : []),
              ...(view === 'record-visit' ? [{ label: 'Record Follow-up', active: true }] : []),
              ...(view === 'ai-analysis' ? [{ label: 'AI Analysis', active: true }] : []),
              ...(view === 'patient-timeline' ? [{ label: 'Longitudinal Timeline', active: true }] : []),
              ...(view === 'patient-detail' ? [{ label: 'Patient Details', active: true }] : []),
            ]}
          />
          <Stepper />
        </div>

        <main className="flex-1 p-4 lg:p-8 max-w-[1600px] mx-auto w-full">

          {view === 'dashboard' && (
            <div className="space-y-6 animate-fade-in-up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h1 className="text-[28px] lg:text-[32px] font-extrabold text-gray-900 tracking-tight leading-[1.1]">Good Morning, Anita 👋</h1>
                  <div className="flex flex-wrap items-center gap-3 mt-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[13px] text-gray-500"><CalendarDays className="w-4 h-4 text-gray-400" strokeWidth={1.8} />15 Jan 2025 • Wednesday</span>
                    <span className="inline-flex items-center gap-1.5 text-[13px] text-gray-500"><MapPin className="w-4 h-4 text-gray-400" strokeWidth={1.8} />PHC Sunderpura, Jaipur</span>
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Live Prototype</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-2 rounded-[12px] bg-white border border-gray-100 shadow-sm text-[12px] font-semibold text-emerald-700"><Wifi className="w-4 h-4 text-emerald-500" strokeWidth={1.8} />Online • Synced 2m ago</span>
                </div>
              </div>

              <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-1">
                {[
                  { icon: Footprints, label: '6 screenings today', color: 'text-medical-700 bg-medical-50 border-medical-100' },
                  { icon: AlertTriangle, label: '2 urgent referrals pending', color: 'text-red-700 bg-red-50 border-red-100' },
                  { icon: CheckCircle2, label: '4 follow-ups completed', color: 'text-emerald-700 bg-emerald-50 border-emerald-100' },
                  { icon: Sparkles, label: '7 screens connected • Flow ready', color: 'text-violet-700 bg-violet-50 border-violet-100' },
                ].map((chip) => (
                  <div key={chip.label} className={`flex items-center gap-2 px-3.5 py-2 rounded-full border text-[12.5px] font-semibold tracking-tight shrink-0 ${chip.color}`}>
                    <chip.icon className="w-4 h-4" strokeWidth={2} />
                    {chip.label}
                  </div>
                ))}
              </div>

              <StatCards />

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                <div className="xl:col-span-2 min-w-0"><PatientsTable onSelectPatient={(id) => navigate('patient-detail', id)} /></div>
                <div className="xl:col-span-1 min-w-0"><RiskChart /></div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
                <div className="min-w-0"><FollowUpSchedule /></div>
                <div className="min-w-0">
                  <div className="bg-white rounded-[20px] border border-gray-100 shadow-[0_1px_3px_rgba(15,23,42,0.04)] overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                      <div><h3 className="text-[15px] font-bold text-gray-900 tracking-tight">Quick Actions</h3><p className="text-[12.5px] text-gray-500 mt-0.5">Tap to navigate prototype flow</p></div>
                      <div className="w-8 h-8 rounded-[10px] bg-gray-900 flex items-center justify-center"><ArrowRight className="w-4 h-4 text-white" strokeWidth={2} /></div>
                    </div>
                    <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[
                        { id: 'record', icon: Camera, title: 'Record New Visit', desc: 'Sunita • Critical • Overdue', grad: 'from-medical-500 to-medical-600', action: () => navigate('record-visit', selectedPatientId) },
                        { id: 'ai', icon: Brain, title: 'AI Analysis', desc: '96.4% conf • Flagship', grad: 'from-emerald-500 to-emerald-600', action: () => navigate('ai-analysis', selectedPatientId) },
                        { id: 'timeline', icon: Clock, title: 'Patient Timeline', desc: '4 visits • 55 days • +43 risk', grad: 'from-violet-500 to-violet-600', action: () => navigate('patient-timeline', selectedPatientId) },
                        { id: 'referral', icon: FileText, title: 'Referral Report', desc: 'Official • SMS Hospital • PDF', grad: 'from-rose-500 to-rose-600', action: () => navigate('referral-report', selectedPatientId) },
                      ].map((a) => (
                        <button key={a.id} onClick={a.action} className="group flex items-start gap-3 p-4 rounded-[14px] border border-gray-100 hover:border-gray-200 bg-white hover:bg-gray-50/80 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(15,23,42,0.06)]">
                          <div className={`w-10 h-10 rounded-[12px] bg-gradient-to-br ${a.grad} flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.12)] group-hover:scale-105 transition-transform`}><a.icon className="w-[18px] h-[18px] text-white" strokeWidth={2} /></div>
                          <div className="flex-1 min-w-0"><p className="text-[13.5px] font-semibold text-gray-900 tracking-tight leading-tight">{a.title}</p><p className="text-[11.5px] text-gray-500 mt-1 leading-snug">{a.desc}</p></div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-2 xl:col-span-1 min-w-0"><AIAlerts /></div>
              </div>
            </div>
          )}

          {view === 'patient-detail' && (
            <div className="space-y-5 animate-fade-in-up">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <button onClick={() => navigate('dashboard')} className="p-2 rounded-[12px] text-gray-500 hover:text-gray-900 hover:bg-white border border-transparent hover:border-gray-200 transition-all shrink-0"><ArrowLeft className="w-5 h-5" strokeWidth={1.8} /></button>
                  <div className="min-w-0">
                    <h1 className="text-[20px] lg:text-[22px] font-extrabold text-gray-900 tracking-tight truncate">Patient File • {patientProfile.name}</h1>
                    <p className="text-[12.5px] text-gray-500 mt-0.5 flex items-center gap-2 flex-wrap"><span>{patientProfile.id}</span><span className="w-1 h-1 rounded-full bg-gray-300" /><span className="font-medium text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded-full">Risk {patientProfile.riskScore}</span><span className="w-1 h-1 rounded-full bg-gray-300" /><span>HbA1c {patientProfile.hba1c}%</span></p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 overflow-x-auto scrollbar-hide">
                  <button onClick={() => navigate('patient-timeline', selectedPatientId)} className="px-3.5 py-2.5 text-[13px] font-semibold text-violet-700 bg-violet-50 border border-violet-100 rounded-[12px] hover:bg-violet-100 transition-colors shrink-0">⏳ Timeline</button>
                  <button onClick={() => navigate('ai-analysis', selectedPatientId)} className="px-3.5 py-2.5 text-[13px] font-semibold text-white bg-gray-900 rounded-[12px] hover:bg-black shadow-sm flex items-center gap-2 shrink-0"><Brain className="w-4 h-4" strokeWidth={2} />AI Analysis</button>
                  <button onClick={() => navigate('record-visit', selectedPatientId)} className="px-3.5 py-2.5 text-[13px] font-semibold text-white bg-gradient-to-r from-medical-600 to-emerald-600 rounded-[12px] shadow-[0_4px_12px_rgba(37,99,235,0.18)] hover:shadow-[0_6px_16px_rgba(37,99,235,0.24)] flex items-center gap-2 shrink-0"><Camera className="w-4 h-4" strokeWidth={2} />New Visit</button>
                </div>
              </div>

              <div className="flex gap-1.5 overflow-x-auto scrollbar-hide bg-white p-1 rounded-[14px] border border-gray-100 shadow-sm w-fit max-w-full">
                {[
                  { id: 'overview', label: 'Overview', icon: FileText },
                  { id: 'wounds', label: 'Wounds', icon: Camera },
                  { id: 'timeline', label: 'Timeline', icon: Clock },
                  { id: 'medical', label: 'Medical', icon: Pill },
                  { id: 'visits', label: 'Visits', icon: Brain },
                  { id: 'voice', label: 'Voice', icon: Mic },
                  { id: 'treatment', label: 'Treatment', icon: Pill },
                  { id: 'referrals', label: 'Referrals', icon: GitBranch },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-3.5 py-2 text-[13px] font-semibold rounded-[12px] whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
                  >
                    <tab.icon className="w-4 h-4" strokeWidth={1.8} />{tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'overview' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 xl:grid-cols-5 gap-5"><div className="xl:col-span-2"><PatientProfileCard /></div><div className="xl:col-span-3"><WoundComparison /></div></div>
                  <AISummaryCard />
                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                    <PatientTimeline /><MedicalHistoryCard />
                    <div className="space-y-5"><ReferralStatusCard /><VoiceNotesCard /></div>
                  </div>
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5"><VisitHistory /><TreatmentNotesCard /></div>
                </div>
              )}
              {activeTab === 'wounds' && <div className="space-y-5"><PatientProfileCard /><WoundComparison /><AISummaryCard /></div>}
              {activeTab === 'timeline' && <div className="grid grid-cols-1 xl:grid-cols-3 gap-5"><div className="xl:col-span-2"><PatientTimeline /></div><div className="xl:col-span-1"><PatientProfileCard /></div></div>}
              {activeTab === 'medical' && <div className="grid grid-cols-1 xl:grid-cols-3 gap-5"><div className="xl:col-span-2"><MedicalHistoryCard /></div><div className="xl:col-span-1"><PatientProfileCard /></div></div>}
              {activeTab === 'visits' && <div className="grid grid-cols-1 xl:grid-cols-3 gap-5"><div className="xl:col-span-2"><VisitHistory /></div><div className="xl:col-span-1"><PatientProfileCard /></div></div>}
              {activeTab === 'voice' && <div className="grid grid-cols-1 xl:grid-cols-3 gap-5"><div className="xl:col-span-2"><VoiceNotesCard /></div><div className="xl:col-span-1"><PatientProfileCard /></div></div>}
              {activeTab === 'treatment' && <div className="grid grid-cols-1 xl:grid-cols-3 gap-5"><div className="xl:col-span-2"><TreatmentNotesCard /></div><div className="xl:col-span-1"><PatientProfileCard /></div></div>}
              {activeTab === 'referrals' && <div className="grid grid-cols-1 xl:grid-cols-3 gap-5"><div className="xl:col-span-2"><ReferralStatusCard /></div><div className="xl:col-span-1"><PatientProfileCard /></div></div>}
            </div>
          )}

          {view === 'record-visit' && (
            <div className="space-y-5 animate-fade-in-up max-w-[1400px] mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <button onClick={() => navigate('patient-detail', selectedPatientId)} className="p-2 rounded-[12px] text-gray-500 hover:text-gray-900 hover:bg-white border border-transparent hover:border-gray-200 shrink-0"><ArrowLeft className="w-5 h-5" strokeWidth={1.8} /></button>
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-medical-100 to-medical-200 border border-medical-100 flex items-center justify-center text-[13px] font-bold text-medical-800 shrink-0">{patientProfile.avatar}</div>
                    <div className="min-w-0"><h1 className="text-[20px] font-extrabold text-gray-900 tracking-tight truncate">Record Follow-up Visit</h1><p className="text-[12.5px] text-gray-500 truncate">{patientProfile.name} • {patientProfile.id} • {patientProfile.village}</p></div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-amber-50 border border-amber-100 text-[12.5px] font-semibold text-amber-800 w-fit"><Clock className="w-4 h-4" strokeWidth={1.8} />Overdue by 1 day • Critical</span>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                <div className="xl:col-span-2 space-y-5">
                  <WoundCaptureCard onImageCaptured={setCapturedImage} capturedImage={capturedImage} />
                  <SymptomsCard value={symptoms} onChange={setSymptoms} />
                </div>
                <div className="space-y-5">
                  <PreviousVisitPreview />
                  <VoiceNoteRecorder onSave={setVoiceTranscript} />
                  <div className="bg-white rounded-[20px] border border-gray-100 shadow-[0_1px_3px_rgba(15,23,42,0.04)] overflow-hidden">
                    <div className="p-5">
                      <h4 className="text-[13.5px] font-bold text-gray-900 mb-4 flex items-center gap-2 tracking-tight"><ShieldCheck className="w-4 h-4 text-emerald-600" strokeWidth={2} />Visit Checklist</h4>
                      <div className="space-y-2.5 mb-5">
                        {[
                          { label: 'Wound image captured', done: !!capturedImage },
                          { label: 'Symptoms documented', done: symptoms.length > 10 },
                          { label: 'Voice note (optional)', done: !!voiceTranscript, optional: true },
                        ].map((item) => (
                          <div key={item.label} className="flex items-center gap-2.5">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${item.done ? 'bg-emerald-500 text-white shadow-sm' : 'bg-gray-100 border border-gray-200'}`}>{item.done ? <CheckCheckIcon /> : <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />}</div>
                            <span className={`text-[13px] font-medium tracking-tight ${item.done ? 'text-gray-900' : 'text-gray-500'}`}>{item.label}</span>
                            {item.optional && <span className="ml-auto text-[11px] text-gray-400">optional</span>}
                          </div>
                        ))}
                      </div>
                      {analysisState === 'idle' && (
                        <button onClick={handleAnalyze} disabled={!capturedImage} className={`w-full flex items-center justify-center gap-2 py-3.5 text-[14px] font-semibold rounded-[14px] transition-all ${capturedImage ? 'text-white bg-gray-900 shadow-[0_4px_12px_rgba(0,0,0,0.12)] hover:bg-black hover:shadow-[0_8px_20px_rgba(0,0,0,0.16)] hover:-translate-y-0.5' : 'text-gray-400 bg-gray-100 border border-gray-200 cursor-not-allowed'}`}>
                          <Brain className="w-[18px] h-[18px]" strokeWidth={2} />Analyze with AI<Sparkles className="w-4 h-4 opacity-60" strokeWidth={1.8} />
                        </button>
                      )}
                      {analysisState === 'analyzing' && (
                        <div className="py-1">
                          <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 rounded-[12px] bg-gray-900 flex items-center justify-center animate-pulse"><Brain className="w-5 h-5 text-white" strokeWidth={2} /></div><div><p className="text-[13.5px] font-bold text-gray-900 tracking-tight">AI Analysis in progress</p><p className="text-[12px] text-gray-500">{analysisProgress.toFixed(0)}% • 6 visits • Edge AI</p></div></div>
                          <div className="h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-gray-900 rounded-full transition-all duration-300" style={{ width: `${Math.min(analysisProgress, 100)}%` }} /></div>
                        </div>
                      )}
                      {analysisState === 'complete' && (
                        <div className="space-y-3 animate-fade-in">
                          <div className="p-4 rounded-[14px] bg-red-50 border border-red-100 flex items-center gap-3">
                            <div className="w-11 h-11 rounded-[12px] bg-red-600 flex items-center justify-center shadow-sm"><AlertTriangle className="w-5 h-5 text-white" strokeWidth={2} /></div>
                            <div><p className="text-[18px] font-extrabold text-red-700 leading-none tracking-tight">91/100</p><p className="text-[11.5px] font-semibold text-red-600 mt-1">Critical • Grade 2 Worsening</p></div>
                          </div>
                          <button onClick={() => navigate('ai-analysis', selectedPatientId)} className="w-full flex items-center justify-center gap-2 py-3.5 text-[13.5px] font-semibold text-white bg-gray-900 rounded-[12px] shadow-sm hover:bg-black hover:shadow-md transition-all">Continue to AI Analysis <ArrowRight className="w-4 h-4" strokeWidth={2} /></button>
                          <button onClick={() => setAnalysisState('idle')} className="w-full py-2.5 text-[12.5px] font-medium text-gray-500 hover:text-gray-700 transition-colors">Retake / Re-analyze</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === 'ai-analysis' && (
            <div className="space-y-5 animate-fade-in-up max-w-[1600px] mx-auto">
              <div className="relative rounded-[20px] bg-gray-900 overflow-hidden border border-gray-800">
                <div className="absolute inset-0 opacity-40"><div className="absolute top-0 right-0 w-[480px] h-[480px] rounded-full bg-gradient-to-bl from-medical-600/20 to-transparent blur-3xl" /><div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-emerald-600/15 to-transparent blur-3xl" /></div>
                <div className="relative p-6 lg:p-7">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-[14px] bg-white text-gray-900 flex items-center justify-center shadow-sm shrink-0"><Brain className="w-6 h-6" strokeWidth={2} /></div>
                      <div className="min-w-0">
                        <h1 className="text-[20px] lg:text-[24px] font-extrabold text-white tracking-tight flex flex-wrap items-center gap-3">AI Progression Analysis<span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-[10px] font-bold tracking-wider text-white/80">FLAGSHIP • v2.4.1</span></h1>
                        <p className="text-[13px] text-gray-400 mt-1.5">{patientProfile.name} • {aiAnalysisData.images.previous.date} → {aiAnalysisData.images.current.date} • {aiAnalysisData.processingTimeMs}ms • {aiAnalysisData.riskAssessment.confidence}% confidence</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right"><p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Overall Risk</p><p className="text-[26px] font-extrabold text-red-400 leading-none tracking-tight mt-1">{aiAnalysisData.riskAssessment.overallScore}<span className="text-[14px] text-gray-500">/100</span></p></div>
                      <div className="w-12 h-12 rounded-full bg-white/10 border border-white/10 flex items-center justify-center"><AlertTriangle className="w-6 h-6 text-red-400" strokeWidth={2} /></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-1.5 bg-white p-1 rounded-[14px] border border-gray-100 shadow-sm w-fit max-w-full overflow-x-auto scrollbar-hide">
                {[
                  { id: 'analysis', label: 'Full Analysis', icon: Brain },
                  { id: 'comparison', label: 'Comparison', icon: Layers },
                  { id: 'explainable', label: 'Explainable AI', icon: Sparkles },
                  { id: 'actions', label: 'Actions & Referral', icon: ShieldCheck },
                ].map((t) => (
                  <button key={t.id} onClick={() => setAiTab(t.id as any)} className={`flex items-center gap-2 px-4 py-2 text-[13px] font-semibold rounded-[12px] whitespace-nowrap transition-all ${aiTab === t.id ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}><t.icon className="w-4 h-4" strokeWidth={2} />{t.label}</button>
                ))}
              </div>

              {aiTab === 'analysis' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-5"><div className="xl:col-span-2 min-w-0"><ComparisonSlider /></div><div className="xl:col-span-1 min-w-0"><RiskOverview /></div></div>
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5"><div className="min-w-0"><ProgressionMetrics /></div><div className="min-w-0"><ExplainableSection /></div></div>
                  <div className="min-w-0"><ActionReferral onGenerateReferral={() => navigate('referral-report', selectedPatientId)} /></div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button onClick={() => navigate('referral-report', selectedPatientId)} className="flex-1 py-3.5 text-[13.5px] font-bold text-white bg-gray-900 rounded-[14px] shadow-[0_4px_12px_rgba(0,0,0,0.12)] hover:bg-black hover:shadow-[0_8px_20px_rgba(0,0,0,0.16)] flex items-center justify-center gap-2 transition-all">Generate Referral Report <ArrowRight className="w-4 h-4" strokeWidth={2} /></button>
                    <button onClick={() => navigate('patient-timeline', selectedPatientId)} className="px-6 py-3.5 text-[13.5px] font-semibold bg-white border border-gray-200 rounded-[14px] hover:bg-gray-50 text-gray-700 transition-colors">Timeline</button>
                  </div>
                </div>
              )}
              {aiTab === 'comparison' && <div className="space-y-5"><ComparisonSlider /><ProgressionMetrics /></div>}
              {aiTab === 'explainable' && <div className="grid grid-cols-1 xl:grid-cols-3 gap-5"><div className="xl:col-span-2"><ExplainableSection /></div><div className="xl:col-span-1"><RiskOverview /></div></div>}
              {aiTab === 'actions' && <div className="max-w-[800px]"><ActionReferral onGenerateReferral={() => navigate('referral-report', selectedPatientId)} /></div>}
            </div>
          )}

          {view === 'patient-timeline' && (
            <div className="space-y-6 animate-fade-in-up">
              <div className="bg-white rounded-[24px] border border-gray-100 shadow-[0_1px_3px_rgba(15,23,42,0.04)] overflow-hidden p-6 lg:p-8">
                <div className="flex flex-col lg:flex-row gap-6 justify-between">
                  <div className="flex gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-[14px] bg-gradient-to-br from-medical-100 to-medical-200 border border-medical-100 flex items-center justify-center text-[16px] font-bold text-medical-800 shrink-0">{patientProfile.avatar}</div>
                    <div className="min-w-0">
                      <h1 className="text-[24px] font-extrabold text-gray-900 tracking-tight leading-tight">Healing Journey <span className="block text-[16px] font-bold text-gray-400 tracking-tight mt-0.5">{patientProfile.name} • {patientProfile.id}</span></h1>
                      <div className="flex flex-wrap gap-3 mt-3 text-[13px] text-gray-500">
                        <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4 text-gray-400" strokeWidth={1.8} />{patientProfile.village}, {patientProfile.district}</span>
                        <span className="inline-flex items-center gap-1.5"><CalendarDays className="w-4 h-4 text-gray-400" strokeWidth={1.8} />{timelineVisits[0].displayDate} → {timelineVisits[3].displayDate}</span>
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-[340px] p-4 rounded-[16px] bg-gray-50 border border-gray-100 shrink-0">
                    <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2"><Activity className="w-4 h-4" strokeWidth={1.8} />Risk Trajectory • 4 visits</p>
                    <div className="flex items-end gap-1.5 h-[56px] mb-3">{timelineVisits.map((v, i) => (<div key={v.id} className="flex-1 flex flex-col items-center gap-1"><span className={`text-[11px] font-bold ${i === 3 ? 'text-red-600' : 'text-gray-600'}`}>{v.riskScore}</span><div className={`w-full rounded-[8px] bg-gradient-to-t ${v.riskGradient}`} style={{ height: `${(v.riskScore / 100) * 56}px` }} /><span className="text-[9px] text-gray-400">V{i + 1}</span></div>))}</div>
                    <div className="flex justify-between text-[11px]"><span className="text-gray-500">{timelineVisits[0].riskScore} → {timelineVisits[3].riskScore}</span><span className="font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-100">+{timelineConclusion.riskChange} points</span></div>
                  </div>
                </div>
              </div>

              <div className="relative max-w-[1000px] mx-auto">
                <div className="absolute left-[20px] top-0 bottom-0 w-[2px] rounded-full bg-gradient-to-b from-amber-300 via-orange-400 to-red-500 opacity-60 hidden lg:block lg:left-1/2 lg:-translate-x-1/2" />
                <div className="space-y-6">
                  {timelineVisits.map((visit, idx) => {
                    const isLeft = idx % 2 === 0;
                    const isExpanded = timelineExpanded === visit.id;
                    return (
                      <div key={visit.id} className="relative">
                        <div className={`absolute left-[8px] lg:left-1/2 lg:-translate-x-1/2 top-8 w-6 h-6 rounded-full bg-gradient-to-br ${visit.riskGradient} shadow-[0_2px_8px_rgba(0,0,0,0.15)] flex items-center justify-center ring-4 ring-[#f8f9fb] z-10`}><span className="text-[10px] font-bold text-white">{visit.visitNumber}</span></div>
                        <div className={`ml-[52px] lg:ml-0 lg:w-[calc(50%-40px)] ${isLeft ? 'lg:mr-auto' : 'lg:ml-auto'}`}>
                          <div className={`bg-white rounded-[20px] border ${isExpanded ? 'border-gray-900 shadow-[0_12px_32px_rgba(0,0,0,0.10)]' : 'border-gray-100 shadow-[0_1px_3px_rgba(15,23,42,0.04)]'} overflow-hidden transition-all duration-300`}>
                            <button onClick={() => setTimelineExpanded(isExpanded ? null : visit.id)} className="w-full text-left p-5">
                              <div className="flex items-center gap-2 flex-wrap mb-2"><span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-gray-900 text-white">V{visit.visitNumber} • Day {visit.daysSinceFirst}</span><span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${visit.riskLevel === 'Critical' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-amber-50 text-amber-700 border-amber-100'}`}>{visit.riskLevel} • {visit.riskScore}</span></div>
                              <h3 className="text-[15px] font-bold text-gray-900 tracking-tight leading-snug">{visit.aiSummary.headline}</h3>
                              <p className="text-[12px] text-gray-500 mt-1.5">{visit.displayDate} • {visit.daysSincePrevious ? `${visit.daysSincePrevious}d since prev` : 'Baseline'}</p>
                            </button>
                            {isExpanded && (
                              <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-3 animate-fade-in">
                                {visit.voiceNote?.present && (
                                  <div className="p-3 rounded-[14px] bg-gray-900 border border-gray-800 flex items-center gap-3 text-white">
                                    <button onClick={() => setPlayingVoice(playingVoice === visit.id ? null : visit.id)} className="w-8 h-8 rounded-[10px] bg-white text-gray-900 flex items-center justify-center shrink-0">{playingVoice === visit.id ? <Pause className="w-4 h-4" strokeWidth={2} /> : <Play className="w-4 h-4 ml-0.5" strokeWidth={2} />}</button>
                                    <p className="text-[12.5px] text-gray-300 italic flex-1 line-clamp-2 leading-relaxed">"{visit.voiceNote.transcript}"</p>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative rounded-[24px] bg-gray-900 border border-gray-800 shadow-[0_12px_32px_rgba(0,0,0,0.18)] overflow-hidden p-6 lg:p-8 max-w-[1100px] mx-auto">
                <div className="absolute top-0 right-0 w-[480px] h-[360px] rounded-full bg-gradient-to-bl from-medical-600/15 to-transparent blur-3xl" />
                <div className="relative">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-[14px] bg-white text-gray-900 flex items-center justify-center shrink-0"><Sparkles className="w-6 h-6" strokeWidth={2} /></div>
                    <div><h2 className="text-[22px] font-extrabold text-white tracking-tight">AI-Generated Conclusion</h2><p className="text-[13px] text-gray-400 mt-1">{timelineConclusion.visitsAnalyzed} visits • {timelineConclusion.totalDays} days • Risk {timelineConclusion.startRisk} → {timelineConclusion.endRisk} • Wound 0 → {timelineConclusion.woundGrowth.to} cm²</p></div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-6 max-w-[520px]">
                    <div className="p-3.5 rounded-[14px] bg-white/5 border border-white/10"><p className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Growth</p><p className="text-[18px] font-bold text-red-300 mt-1 tracking-tight">{timelineConclusion.woundGrowth.to} cm²</p></div>
                    <div className="p-3.5 rounded-[14px] bg-white/5 border border-white/10"><p className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Risk</p><p className="text-[18px] font-bold text-orange-300 mt-1 tracking-tight">+{timelineConclusion.riskChange}</p></div>
                    <div className="p-3.5 rounded-[14px] bg-white/5 border border-white/10"><p className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">HbA1c</p><p className="text-[18px] font-bold text-amber-300 mt-1 tracking-tight">{timelineConclusion.hba1cTrend.change}</p></div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button onClick={() => navigate('referral-report', selectedPatientId)} className="flex-1 py-3 text-[13.5px] font-bold text-gray-900 bg-white rounded-[12px] shadow-sm hover:bg-gray-100 flex items-center justify-center gap-2 transition-colors">Generate Referral Report <ArrowRight className="w-4 h-4" strokeWidth={2} /></button>
                    <button onClick={() => navigate('ai-analysis', selectedPatientId)} className="px-6 py-3 text-[13.5px] font-semibold bg-white/10 border border-white/15 text-white rounded-[12px] hover:bg-white/15 transition-colors">AI Analysis</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-10 pb-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] text-gray-400 border-t border-gray-100 pt-6">
            <span className="flex items-center gap-2"><HeartPulse className="w-4 h-4 text-medical-500" strokeWidth={1.8} />Prototype • 7 screens • NoiSnap AI v2.4.1 • Patient {selectedPatientId} • Edge AI</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />Flow: Landing → Dashboard → Patient → Record → AI → Timeline → Referral</span>
          </div>

        </main>
      </div>
    </div>
  );
}

function CheckCheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
  );
}
