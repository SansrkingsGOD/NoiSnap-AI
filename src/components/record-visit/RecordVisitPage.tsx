import { useState } from 'react';
import {
  ArrowLeft,
  Sparkles,
  Brain,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import Sidebar from '../dashboard/Sidebar';
import DashboardTopNav from '../dashboard/DashboardTopNav';
import WoundCaptureCard from './WoundCaptureCard';
import SymptomsCard from './SymptomsCard';
import VoiceNoteRecorder from './VoiceNoteRecorder';
import PreviousVisitPreview from './PreviousVisitPreview';
import { patientProfile } from '../../data/patientDetailData';

interface RecordVisitPageProps {
  onBack: () => void;
  onComplete: () => void;
}

type AnalysisState = 'idle' | 'analyzing' | 'complete';

export default function RecordVisitPage({ onBack, onComplete }: RecordVisitPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('patients');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [symptoms, setSymptoms] = useState('');
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [analysisState, setAnalysisState] = useState<AnalysisState>('idle');
  const [progress, setProgress] = useState(0);

  const checklist = [
    { label: 'Wound image captured', done: !!capturedImage },
    { label: 'Symptoms documented', done: symptoms.trim().length > 10 },
    { label: 'Voice note (optional)', done: !!voiceTranscript, optional: true },
  ];

  const canAnalyze = !!capturedImage && symptoms.trim().length > 10;

  const handleAnalyze = () => {
    if (!canAnalyze) return;
    setAnalysisState('analyzing');
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setAnalysisState('complete');
          return 100;
        }
        return prev + Math.random() * 14 + 2;
      });
    }, 280);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <Sidebar
        open={sidebarOpen}
        activeView={activeView}
        onChangeView={(view) => {
          setActiveView(view);
          setSidebarOpen(false);
          if (view === 'dashboard') onBack();
        }}
      />

      <div className="lg:ml-[260px] min-h-screen flex flex-col">
        <DashboardTopNav
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="flex-1 p-4 lg:p-8 max-w-[1400px] mx-auto w-full">
          {/* Breadcrumb */}
          <div className="mb-6 animate-fade-in-up">
            <div className="flex items-center gap-3">
              <button
                onClick={onBack}
                className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-white border border-transparent hover:border-gray-200 transition-all"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-[13px]">
                <button onClick={onBack} className="text-gray-400 hover:text-medical-600 transition-colors font-medium">
                  Patients
                </button>
                <span className="text-gray-300">/</span>
                <span className="text-gray-400 font-medium">{patientProfile.name}</span>
                <span className="text-gray-300">/</span>
                <span className="text-gray-900 font-semibold">New Follow-up</span>
              </div>
            </div>
          </div>

          {/* Patient mini header */}
          <div className="mb-8 animate-fade-in-up delay-100" style={{ opacity: 0 }}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-medical-100 to-medical-200 flex items-center justify-center text-[15px] font-bold text-medical-800 shadow-sm">
                  {patientProfile.avatar}
                </div>
                <div>
                  <h1 className="text-[22px] lg:text-[26px] font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                    Record Follow-up Visit
                    <span className="hidden sm:inline-flex items-center gap-1.5 text-[12px] font-semibold px-2.5 py-1 rounded-lg bg-medical-50 text-medical-700 border border-medical-100">
                      <Brain className="w-3.5 h-3.5" />
                      AI Guided
                    </span>
                  </h1>
                  <p className="text-[14px] text-gray-500 mt-0.5">
                    For <span className="font-semibold text-gray-700">{patientProfile.name}</span> • {patientProfile.id} • {patientProfile.village}, {patientProfile.district}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-100">
                  <Clock className="w-4 h-4 text-amber-600" />
                  <span className="text-[13px] font-semibold text-amber-800">Follow-up overdue by 1 day</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left column */}
            <div className="xl:col-span-2 space-y-6">
              <div className="animate-fade-in-up delay-200" style={{ opacity: 0 }}>
                <WoundCaptureCard onImageCaptured={setCapturedImage} capturedImage={capturedImage} />
              </div>

              <div className="animate-fade-in-up delay-300" style={{ opacity: 0 }}>
                <SymptomsCard value={symptoms} onChange={setSymptoms} />
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-6">
              <div className="animate-fade-in-up delay-200" style={{ opacity: 0 }}>
                <PreviousVisitPreview />
              </div>

              <div className="animate-fade-in-up delay-300" style={{ opacity: 0 }}>
                <VoiceNoteRecorder onSave={setVoiceTranscript} />
              </div>

              {/* Checklist + Analyze CTA */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-fade-in-up delay-400" style={{ opacity: 0 }}>
                <div className="p-6">
                  <h4 className="text-[14px] font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Visit Checklist
                  </h4>

                  <div className="space-y-3 mb-6">
                    {checklist.map((item) => (
                      <div key={item.label} className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                          item.done
                            ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20'
                            : 'bg-gray-100 text-gray-400 border border-gray-200'
                        }`}>
                          {item.done ? <CheckCircle2 className="w-4 h-4" /> : <span className="w-2 h-2 rounded-full bg-gray-300" />}
                        </div>
                        <span className={`text-[13px] font-medium ${item.done ? 'text-gray-900' : 'text-gray-500'}`}>
                          {item.label}
                        </span>
                        {item.optional && (
                          <span className="text-[11px] text-gray-400 ml-auto">optional</span>
                        )}
                      </div>
                    ))}
                  </div>

                  {analysisState === 'idle' && (
                    <>
                      <button
                        onClick={handleAnalyze}
                        disabled={!canAnalyze}
                        className={`w-full group flex items-center justify-center gap-2.5 px-6 py-4 text-[15px] font-semibold rounded-2xl transition-all duration-300 ${
                          canAnalyze
                            ? 'text-white bg-gradient-to-r from-medical-600 to-emerald-600 shadow-lg shadow-medical-600/20 hover:shadow-xl hover:shadow-medical-600/30 hover:-translate-y-0.5'
                            : 'text-gray-400 bg-gray-100 border border-gray-200 cursor-not-allowed'
                        }`}
                      >
                        <Brain className="w-5 h-5" />
                        Analyze with AI
                        <Sparkles className="w-4 h-4 opacity-70" />
                      </button>

                      {!canAnalyze && (
                        <p className="text-[12px] text-gray-400 text-center mt-3">
                          Capture wound image and add symptoms to enable AI analysis
                        </p>
                      )}
                    </>
                  )}

                  {analysisState === 'analyzing' && (
                    <div className="py-2">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-medical-500 to-emerald-500 flex items-center justify-center animate-pulse">
                          <Brain className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-[14px] font-bold text-gray-900">AI Analysis in progress</p>
                          <p className="text-[12px] text-gray-400">Comparing with 6 previous visits</p>
                        </div>
                      </div>

                      <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden mb-3">
                        <div
                          className="h-full bg-gradient-to-r from-medical-500 to-emerald-500 rounded-full transition-all duration-300"
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                      </div>

                      <div className="space-y-2">
                        {[
                          `Image quality check — ${progress > 15 ? '✓ Passed' : 'Checking...'}`,
                          `Wound segmentation — ${progress > 35 ? '✓ Complete' : progress > 20 ? 'Processing...' : 'Queued'}`,
                          `Risk classification — ${progress > 65 ? '✓ Complete' : progress > 40 ? 'Processing...' : 'Queued'}`,
                          `Longitudinal comparison — ${progress > 85 ? '✓ Complete' : progress > 65 ? 'Processing...' : 'Queued'}`,
                        ].map((step, i) => (
                          <div key={i} className="flex items-center gap-2 text-[12px]">
                            <div className={`w-1.5 h-1.5 rounded-full ${progress > 15 + i * 20 ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                            <span className={progress > 15 + i * 20 ? 'text-gray-700 font-medium' : 'text-gray-400'}>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {analysisState === 'complete' && (
                    <div className="space-y-4 animate-fade-in">
                      {/* Risk badge */}
                      <div className="p-4 rounded-2xl bg-gradient-to-r from-red-50 to-red-100/30 border border-red-100">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-red-500 flex items-center justify-center shadow-md shadow-red-500/20">
                              <AlertTriangle className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <p className="text-[20px] font-extrabold text-red-700 leading-none">91/100</p>
                              <p className="text-[12px] font-semibold text-red-600 mt-1">Critical Risk • IWGDF 3</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold px-2 py-1 rounded-md bg-red-100 text-red-700 border border-red-200">
                            WORSENING
                          </span>
                        </div>
                      </div>

                      {/* Findings preview */}
                      <div className="space-y-2">
                        <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">AI Findings Preview</p>
                        {[
                          'Grade 2 ulcer • 2.1 × 1.8 cm • depth 3mm',
                          'Periulcer maceration — new finding',
                          'Wound area increased 50% vs 28 Dec',
                          '96.4% confidence • Model v2.4.1',
                        ].map((f, i) => (
                          <div key={i} className="flex items-start gap-2 p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                            <span className="text-[13px] text-gray-700">{f}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={onComplete}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-[14px] font-semibold text-white bg-gradient-to-r from-medical-600 to-emerald-600 rounded-xl shadow-md hover:shadow-lg transition-all"
                        >
                          Save & Refer
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setAnalysisState('idle')}
                          className="px-4 py-3 text-[13px] font-semibold text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
                        >
                          Re-analyze
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Privacy footer */}
                <div className="px-6 py-3 bg-gray-50/50 border-t border-gray-100">
                  <p className="text-[11px] text-gray-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3 h-3" />
                    On-device AI • End-to-end encrypted • HIPAA ready
                  </p>
                </div>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm">
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Time Spent</p>
                  <p className="text-[20px] font-extrabold text-gray-900 mt-1">4m 32s</p>
                  <p className="text-[12px] text-gray-400 mt-0.5">Avg: 6m per visit</p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm">
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Offline Sync</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <p className="text-[14px] font-bold text-emerald-700">Queued</p>
                  </div>
                  <p className="text-[12px] text-gray-400 mt-0.5">Will sync when online</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
