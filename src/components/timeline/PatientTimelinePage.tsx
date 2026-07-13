import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Brain,
  Mic,
  Pill,
  MapPin,
  Clock,
  TrendingUp,
  AlertTriangle,
  Play,
  Pause,
  CheckCircle2,
  Sparkles,
  Activity,
  Zap,
  Heart,
  FileText,
  ShieldCheck,
  Award,
} from 'lucide-react';
import Sidebar from '../dashboard/Sidebar';
import DashboardTopNav from '../dashboard/DashboardTopNav';
import { timelineVisits, timelineConclusion } from '../../data/timelineData';
import { patientProfile } from '../../data/patientDetailData';

interface PatientTimelinePageProps {
  onBack: () => void;
  onViewAnalysis?: () => void;
}

function WoundImageMock({ variant, area, compact = false }: { variant: string; area: number | null; compact?: boolean }) {
  const sizes: Record<string, { w: number; h: number; border: string; bg: string }> = {
    callus: { w: 36, h: 28, border: 'border-amber-300/60', bg: 'bg-amber-200/30' },
    'early-ulcer': { w: 52, h: 40, border: 'border-orange-400/60', bg: 'bg-orange-300/25' },
    grade1: { w: 68, h: 52, border: 'border-orange-400/60', bg: 'bg-orange-400/20' },
    grade2: { w: compact ? 68 : 92, h: compact ? 54 : 76, border: 'border-red-400/60', bg: 'bg-red-400/22' },
    healthy: { w: 0, h: 0, border: '', bg: '' },
  };
  const s = sizes[variant] || sizes.callus;

  return (
    <div className={`relative rounded-[20px] overflow-hidden bg-[#faf6f1] ${compact ? 'aspect-[4/3]' : 'aspect-[16/11]'} border border-gray-100`}>
      {/* Skin base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === 'grade2'
              ? `radial-gradient(ellipse at 55% 50%, rgba(220,50,47,0.26) 0%, transparent 54%), linear-gradient(135deg, #f0e6d8 0%, #e8d5c4 32%, #dcc8b5 68%, #d4bfac 100%)`
              : variant === 'grade1'
              ? `radial-gradient(ellipse at 54% 50%, rgba(249,115,22,0.20) 0%, transparent 52%), linear-gradient(135deg, #f2e8d8 0%, #e8d5c4 40%, #dcc8b5 100%)`
              : variant === 'early-ulcer'
              ? `radial-gradient(ellipse at 54% 48%, rgba(249,115,22,0.14) 0%, transparent 48%), linear-gradient(135deg, #f5ead8 0%, #e8d5c4 100%)`
              : `linear-gradient(135deg, #f5ead8 0%, #ebd8c2 100%)`,
        }}
      />
      <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, #8a735a 1px, transparent 0)`, backgroundSize: '9px 9px' }} />

      {/* Wound / callus */}
      {variant !== 'healthy' && s.w > 0 && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div
            className={`rounded-[50%] border-2 border-dashed ${s.border} flex items-center justify-center relative`}
            style={{ width: `${s.w}px`, height: `${s.h}px` }}
          >
            <div className={`w-full h-full rounded-[50%] ${s.bg}`} />
            {variant === 'grade2' && (
              <>
                <div className="absolute inset-[12%] rounded-[50%] bg-amber-400/20 border border-amber-400/20" />
                <div className="absolute top-[28%] left-[22%] w-2.5 h-2.5 rounded-full bg-red-500/30" />
              </>
            )}
          </div>
        </div>
      )}

      {variant === 'healthy' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-[11px] font-semibold text-emerald-700 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            No wound
          </div>
        </div>
      )}

      {!compact && area !== null && area > 0 && (
        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md text-white text-[11px] font-semibold shadow-sm">
          {area} cm² • {variant === 'grade2' ? 'Grade 2' : variant === 'grade1' ? 'Grade 1' : 'Pre-ulcer'}
        </div>
      )}

      {compact && area !== null && area > 0 && (
        <div className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-black/50 backdrop-blur-md text-white text-[10px] font-bold flex items-center justify-center">
          {area}
        </div>
      )}
    </div>
  );
}

function RiskBadge({ level, score }: { level: string; score: number }) {
  const map: Record<string, string> = {
    Low: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    Moderate: 'bg-amber-50 text-amber-700 border-amber-100',
    High: 'bg-orange-50 text-orange-700 border-orange-100',
    Critical: 'bg-red-50 text-red-600 border-red-100',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border ${map[level] || map.Moderate}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${level === 'Critical' ? 'bg-red-500' : level === 'High' ? 'bg-orange-500' : level === 'Moderate' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
      {level} • {score}
    </span>
  );
}

export default function PatientTimelinePage({ onBack, onViewAnalysis }: PatientTimelinePageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('timeline');
  const [expandedVisit, setExpandedVisit] = useState<string | null>(timelineVisits[3].id);
  const [playingVoice, setPlayingVoice] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <Sidebar open={sidebarOpen} activeView={activeView} onChangeView={(v) => { setActiveView(v); setSidebarOpen(false); if (v === 'dashboard') onBack(); }} />
      <div className="lg:ml-[260px] min-h-screen flex flex-col">
        <DashboardTopNav sidebarOpen={sidebarOpen} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1">
          {/* Breadcrumb */}
          <div className="px-4 lg:px-8 pt-6">
            <div className="max-w-[1280px] mx-auto flex items-center gap-3 text-[13px]">
              <button onClick={onBack} className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-white border border-transparent hover:border-gray-200 transition-all">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <span className="text-gray-400 hover:text-medical-600 cursor-pointer font-medium" onClick={onBack}>Dashboard</span>
              <span className="text-gray-300">/</span>
              <span className="text-gray-400">{patientProfile.name}</span>
              <span className="text-gray-300">/</span>
              <span className="text-gray-900 font-semibold flex items-center gap-2">
                Longitudinal Timeline
                <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-medical-600 to-emerald-600 text-white text-[10px] font-bold">STUNNING</span>
              </span>
            </div>
          </div>

          {/* Hero Header — Apple Health minimal with soft gradient */}
          <div className="px-4 lg:px-8 mt-6">
            <div className="max-w-[1280px] mx-auto relative rounded-[32px] bg-white border border-gray-100 shadow-sm overflow-hidden">
              <div className="absolute inset-0">
                <div className="absolute top-0 right-0 w-[600px] h-[300px] rounded-full bg-gradient-to-bl from-medical-50 to-transparent blur-3xl" />
                <div className="absolute bottom-0 left-20 w-[500px] h-[400px] rounded-full bg-gradient-to-tr from-emerald-50/60 to-transparent blur-3xl" />
                <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-gray-100 to-transparent hidden lg:block" />
              </div>

              <div className="relative p-7 lg:p-10">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-medical-100 to-medical-200 flex items-center justify-center text-[18px] font-bold text-medical-800 shadow-sm flex-shrink-0">
                      {patientProfile.avatar}
                    </div>
                    <div>
                      <h1 className="text-[28px] lg:text-[36px] font-extrabold text-gray-900 tracking-tight leading-tight">
                        Healing Journey
                        <span className="block text-[20px] lg:text-[22px] font-bold text-gray-400 mt-1 tracking-tight">Sunita Sharma • {patientProfile.id}</span>
                      </h1>
                      <div className="flex items-center gap-3 mt-4 flex-wrap">
                        <span className="flex items-center gap-1.5 text-[13px] text-gray-500">
                          <MapPin className="w-4 h-4" />
                          {patientProfile.village}, {patientProfile.district}
                        </span>
                        <span className="flex items-center gap-1.5 text-[13px] text-gray-500">
                          <Calendar className="w-4 h-4" />
                          {timelineVisits[0].displayDate} → {timelineVisits[3].displayDate} • {timelineConclusion.totalDays} days
                        </span>
                        <span className="flex items-center gap-1.5 text-[13px] font-medium text-red-600 bg-red-50 px-2.5 py-1 rounded-full border border-red-100">
                          <TrendingUp className="w-3.5 h-3.5" />
                          Deteriorating trajectory
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mini trajectory */}
                  <div className="lg:w-[360px] flex-shrink-0">
                    <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100">
                      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Activity className="w-3.5 h-3.5" />
                        Risk Trajectory • 4 visits
                      </p>
                      <div className="flex items-end gap-1.5 h-[64px] mb-3">
                        {timelineVisits.map((v, i) => (
                          <div key={v.id} className="flex-1 flex flex-col items-center gap-1">
                            <span className={`text-[11px] font-bold ${i === timelineVisits.length - 1 ? 'text-red-600' : 'text-gray-600'}`}>{v.riskScore}</span>
                            <div className={`w-full rounded-lg bg-gradient-to-t ${v.riskGradient} transition-all`} style={{ height: `${(v.riskScore / 100) * 64}px` }} />
                            <span className="text-[9px] font-medium text-gray-400">V{i + 1}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-gray-500">{timelineVisits[0].riskScore} → {timelineVisits[3].riskScore}</span>
                        <span className="font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-md border border-red-100">+{timelineConclusion.riskChange} points in {timelineConclusion.totalDays}d</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Wound progression strip */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <span className="w-6 h-[1px] bg-gray-300" />
                    Wound Progression Visualization
                    <span className="w-6 h-[1px] bg-gray-300" />
                  </p>
                  <div className="flex items-center gap-2 lg:gap-3 overflow-x-auto scrollbar-hide pb-2">
                    {timelineVisits.map((v, i) => (
                      <div key={v.id} className="flex items-center gap-2 lg:gap-3 flex-shrink-0">
                        <div className="w-[96px] lg:w-[128px]">
                          <WoundImageMock variant={v.wound.imageVariant} area={v.wound.area} compact />
                          <div className="mt-2 text-center">
                            <p className="text-[11px] font-bold text-gray-900">{v.displayDate.split(' ')[0]} {v.displayDate.split(' ')[1]}</p>
                            <p className="text-[10px] text-gray-400">{v.wound.area ? `${v.wound.area} cm²` : 'No wound'}</p>
                          </div>
                        </div>
                        {i < timelineVisits.length - 1 && (
                          <div className="flex flex-col items-center gap-1 pb-8">
                            <div className="w-8 h-[2px] bg-gradient-to-r from-gray-200 to-gray-300 hidden sm:block" />
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">
                              +{(((timelineVisits[i + 1].wound.area || 0) - (v.wound.area || 0)) / Math.max(v.wound.area || 0.5, 0.5) * 100).toFixed(0)}%
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="px-4 lg:px-8 mt-8 pb-12">
            <div className="max-w-[1280px] mx-auto relative">
              {/* Vertical line — gradient from amber to red */}
              <div className="absolute left-[20px] lg:left-1/2 lg:-translate-x-1/2 top-0 bottom-0 w-[3px] rounded-full bg-gradient-to-b from-amber-300 via-orange-400 to-red-500 opacity-80" />
              <div className="absolute left-[20px] lg:left-1/2 lg:-translate-x-1/2 top-0 bottom-0 w-[3px] rounded-full bg-gradient-to-b from-amber-300 via-orange-400 to-red-500 blur-[6px] opacity-30" />

              <div className="space-y-10 lg:space-y-16">
                {timelineVisits.map((visit, idx) => {
                  const isLeft = idx % 2 === 0;
                  const isExpanded = expandedVisit === visit.id;
                  const prevArea = idx > 0 ? timelineVisits[idx - 1].wound.area : null;
                  const areaDelta = visit.wound.area !== null && prevArea !== null ? visit.wound.area - prevArea : null;

                  return (
                    <div key={visit.id} className="relative">
                      {/* Node dot */}
                      <div className="absolute left-[8px] lg:left-1/2 lg:-translate-x-1/2 top-8 z-20">
                        <div className="relative">
                          <div className={`w-[26px] h-[26px] rounded-full bg-gradient-to-br ${visit.riskGradient} shadow-lg flex items-center justify-center ring-[4px] ring-white`}>
                            <span className="text-[11px] font-bold text-white">{visit.visitNumber}</span>
                          </div>
                          {visit.riskLevel === 'Critical' && (
                            <div className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-30" />
                          )}
                        </div>
                      </div>

                      {/* Connector delta pill — shows between nodes */}
                      {idx > 0 && areaDelta !== null && areaDelta !== 0 && (
                        <div className="absolute left-[48px] lg:left-1/2 lg:-translate-x-1/2 -top-6 z-10 hidden sm:flex">
                          <div className="px-2.5 py-1 rounded-full bg-white border border-gray-200 shadow-sm text-[11px] font-bold flex items-center gap-1">
                            {areaDelta > 0 ? <TrendingUp className="w-3 h-3 text-red-500" /> : <TrendingUp className="w-3 h-3 text-emerald-500 rotate-180" />}
                            <span className={areaDelta > 0 ? 'text-red-600' : 'text-emerald-600'}>
                              {areaDelta > 0 ? '+' : ''}{areaDelta.toFixed(2)} cm² • {visit.aiSummary.keyChange?.split(' ')[0] || ''}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Card */}
                      <div className={`ml-[56px] lg:ml-0 lg:w-[calc(50%-48px)] ${isLeft ? 'lg:mr-auto lg:pr-0' : 'lg:ml-auto'} animate-fade-in-up`} style={{ animationDelay: `${idx * 0.12}s`, opacity: 0 } as any}>
                        <div className={`group bg-white rounded-[24px] border ${isExpanded ? 'border-medical-200 shadow-xl shadow-medical-500/5' : 'border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200'} overflow-hidden transition-all duration-300`}>
                          {/* Card header */}
                          <button onClick={() => setExpandedVisit(isExpanded ? null : visit.id)} className="w-full text-left">
                            <div className="p-6">
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-gray-900 text-white tracking-wide">
                                      Visit {visit.visitNumber} • Day {visit.daysSinceFirst}
                                    </span>
                                    <RiskBadge level={visit.riskLevel} score={visit.riskScore} />
                                    <span className="text-[11px] text-gray-400 font-medium">{visit.type}</span>
                                  </div>
                                  <h3 className="mt-3 text-[18px] font-extrabold text-gray-900 tracking-tight leading-tight">
                                    {visit.aiSummary.headline}
                                  </h3>
                                  <div className="mt-2 flex items-center gap-3 text-[12px] text-gray-400">
                                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{visit.displayDate}</span>
                                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{visit.daysSincePrevious ? `${visit.daysSincePrevious}d since previous` : 'Baseline visit'}</span>
                                  </div>
                                </div>
                                <div className="hidden sm:flex flex-col items-center gap-1 flex-shrink-0">
                                  <div className="w-14 h-14 relative">
                                    <svg viewBox="0 0 56 56" className="w-full h-full -rotate-90">
                                      <circle cx="28" cy="28" r="22" fill="none" stroke="#f1f5f9" strokeWidth="5" />
                                      <circle cx="28" cy="28" r="22" fill="none" stroke={visit.riskColor} strokeWidth="5" strokeLinecap="round" strokeDasharray={`${(visit.riskScore / 100) * (2 * Math.PI * 22)} ${2 * Math.PI * 22}`} />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                      <span className="text-[12px] font-extrabold" style={{ color: visit.riskColor }}>{visit.riskScore}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Wound image row */}
                              <div className="mt-5 grid grid-cols-1 sm:grid-cols-5 gap-4">
                                <div className="sm:col-span-3">
                                  <WoundImageMock variant={visit.wound.imageVariant} area={visit.wound.area} />
                                </div>
                                <div className="sm:col-span-2 space-y-3">
                                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                                    <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Measurements</p>
                                    <div className="mt-2 space-y-1.5">
                                      <div className="flex justify-between text-[12px]"><span className="text-gray-500">Area</span><span className="font-bold text-gray-900">{visit.wound.area !== null ? `${visit.wound.area} cm²` : '—'}</span></div>
                                      <div className="flex justify-between text-[12px]"><span className="text-gray-500">Size</span><span className="font-medium text-gray-700">{visit.wound.width && visit.wound.height ? `${visit.wound.width} × ${visit.wound.height} cm` : '—'}</span></div>
                                      <div className="flex justify-between text-[12px]"><span className="text-gray-500">Depth</span><span className="font-medium text-gray-700">{visit.wound.depth !== null ? `${visit.wound.depth} mm` : '—'}</span></div>
                                      <div className="flex justify-between text-[12px]"><span className="text-gray-500">HbA1c</span><span className={`font-bold ${visit.hba1c >= 9 ? 'text-red-600' : 'text-amber-600'}`}>{visit.hba1c}%</span></div>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className={`flex-1 h-2 rounded-full bg-gray-100 overflow-hidden`}>
                                      <div className={`h-full rounded-full bg-gradient-to-r ${visit.riskGradient}`} style={{ width: `${visit.riskScore}%` }} />
                                    </div>
                                    <span className="text-[11px] font-medium text-gray-400">{visit.aiSummary.confidence}% AI</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </button>

                          {/* Expanded content */}
                          {isExpanded && (
                            <div className="px-6 pb-6 space-y-5 animate-fade-in border-t border-gray-100 pt-5">
                              {/* AI Summary */}
                              <div>
                                <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                                  <Brain className="w-4 h-4 text-medical-600" />
                                  AI Analysis • {visit.aiSummary.confidence}% confidence
                                </p>
                                <div className="space-y-2">
                                  {visit.aiSummary.findings.map((f, i) => (
                                    <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-medical-50/40 border border-medical-100/40">
                                      <span className="w-5 h-5 rounded-full bg-medical-100 text-medical-700 text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                                      <span className="text-[13px] text-gray-700 leading-relaxed">{f}</span>
                                    </div>
                                  ))}
                                </div>
                                {visit.aiSummary.keyChange && (
                                  <div className={`mt-3 p-3 rounded-xl border flex items-center gap-2 ${visit.aiSummary.changeType === 'worsening' ? 'bg-red-50 border-red-100 text-red-800' : 'bg-amber-50 border-amber-100 text-amber-800'}`}>
                                    <TrendingUp className={`w-4 h-4 ${visit.aiSummary.changeType === 'worsening' ? 'text-red-600' : 'text-amber-600'}`} />
                                    <span className="text-[13px] font-semibold">{visit.aiSummary.keyChange}</span>
                                  </div>
                                )}
                              </div>

                              {/* Treatment + Voice grid */}
                              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                                  <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <Pill className="w-4 h-4" />
                                    Treatment Notes
                                  </p>
                                  <p className="text-[13px] text-gray-600 leading-relaxed mb-3">{visit.treatment.notes}</p>
                                  <div className="space-y-1.5">
                                    {visit.treatment.medications.slice(0, 3).map((m, i) => (
                                      <div key={i} className="flex items-center gap-2 text-[12px] text-gray-700">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        {m}
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="space-y-3">
                                  {/* Vitals */}
                                  <div className="p-4 rounded-2xl bg-white border border-gray-100">
                                    <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Vitals</p>
                                    <div className="grid grid-cols-2 gap-2">
                                      <span className="text-[12px] px-2.5 py-1.5 rounded-lg bg-gray-50 border border-gray-100 text-gray-700">BP {visit.vitals.bp}</span>
                                      <span className="text-[12px] px-2.5 py-1.5 rounded-lg bg-red-50 border border-red-100 text-red-700 font-medium">Sugar {visit.vitals.sugar}</span>
                                      <span className="text-[12px] px-2.5 py-1.5 rounded-lg bg-gray-50 border border-gray-100 text-gray-700">Temp {visit.vitals.temp}</span>
                                      <span className="text-[12px] px-2.5 py-1.5 rounded-lg bg-gray-50 border border-gray-100 text-gray-700">Wt {visit.vitals.weight}</span>
                                    </div>
                                  </div>

                                  {/* Voice */}
                                  {visit.voiceNote?.present ? (
                                    <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-100">
                                      <div className="flex items-center justify-between mb-3">
                                        <p className="text-[12px] font-semibold text-sky-800 flex items-center gap-1.5">
                                          <Mic className="w-4 h-4" />
                                          Voice Note
                                        </p>
                                        <span className="text-[11px] font-medium text-sky-600 bg-white px-2 py-0.5 rounded-full border border-sky-100">{visit.voiceNote.duration}</span>
                                      </div>

                                      <div className="flex items-center gap-3 mb-3">
                                        <button
                                          onClick={() => setPlayingVoice(playingVoice === visit.id ? null : visit.id)}
                                          className="w-10 h-10 rounded-xl bg-sky-500 hover:bg-sky-600 text-white flex items-center justify-center shadow-sm transition-colors flex-shrink-0"
                                        >
                                          {playingVoice === visit.id ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                                        </button>
                                        <div className="flex-1 flex items-center gap-[2px] h-6">
                                          {Array.from({ length: 24 }).map((_, i) => (
                                            <div key={i} className={`flex-1 rounded-full ${playingVoice === visit.id ? 'bg-sky-400' : 'bg-sky-200'}`} style={{ height: `${20 + Math.random() * 80}%`, opacity: playingVoice === visit.id ? 0.5 + Math.random() * 0.5 : 0.8 }} />
                                          ))}
                                        </div>
                                      </div>

                                      <p className="text-[12px] text-sky-900/80 leading-relaxed italic line-clamp-3">"{visit.voiceNote.transcript}"</p>
                                      <div className="flex gap-1.5 mt-2 flex-wrap">
                                        {visit.voiceNote.tags.map((t) => (
                                          <span key={t} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white text-sky-700 border border-sky-100">{t}</span>
                                        ))}
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 border-dashed text-center">
                                      <p className="text-[12px] text-gray-400">No voice note for this visit</p>
                                    </div>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center justify-between pt-2">
                                <span className="text-[12px] text-gray-400 flex items-center gap-1.5">
                                  <span className="w-6 h-6 rounded-full bg-medical-100 flex items-center justify-center text-[11px] font-bold text-medical-700">{visit.ashaWorker.split(' ')[0][0]}</span>
                                  {visit.ashaWorker} • ASHA
                                </span>
                                <span className="text-[12px] text-medical-600 font-medium flex items-center gap-1">
                                  Next: {visit.nextAction} <span className="hidden sm:inline">→</span>
                                </span>
                              </div>
                            </div>
                          )}

                          {/* Collapsed hint */}
                          {!isExpanded && (
                            <div className="px-6 pb-4">
                              <div className="flex items-center gap-2 text-[12px] text-gray-400">
                                <span className="w-6 h-[1px] bg-gray-200" />
                                Tap to expand • {visit.treatment.medications.length} meds • {visit.voiceNote?.present ? 'Voice note available' : 'No voice'}
                                <span className="ml-auto text-medical-600 font-medium group-hover:translate-x-0.5 transition-transform">Expand ↓</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* AI Conclusion — Most premium card */}
              <div className="mt-16 lg:mt-20 relative">
                {/* Glow */}
                <div className="absolute -inset-4 bg-gradient-to-r from-medical-100/40 via-violet-100/30 to-emerald-100/40 rounded-[32px] blur-2xl" />

                <div className="relative rounded-[28px] bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 border border-gray-800 shadow-2xl shadow-gray-900/20 overflow-hidden">
                  {/* BG pattern */}
                  <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: '28px 28px' }} />
                  <div className="absolute top-0 right-0 w-[600px] h-[400px] rounded-full bg-gradient-to-bl from-medical-600/20 to-transparent blur-3xl" />
                  <div className="absolute bottom-0 left-0 w-[500px] h-[400px] rounded-full bg-gradient-to-tr from-emerald-600/15 to-transparent blur-3xl" />

                  <div className="relative p-7 lg:p-10">
                    <div className="flex items-start gap-5 mb-8">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-medical-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-medical-600/20 flex-shrink-0">
                        <Sparkles className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 flex-wrap">
                          <h2 className="text-[26px] lg:text-[32px] font-extrabold text-white tracking-tight">AI-Generated Conclusion</h2>
                          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-bold text-white/80 tracking-wider flex items-center gap-1.5">
                            <Zap className="w-3.5 h-3.5 text-amber-300" />
                            NoiSnap AI v2.4.1 • {timelineConclusion.visitsAnalyzed} visits analyzed
                          </span>
                        </div>
                        <p className="text-[15px] text-gray-400 mt-2 leading-relaxed max-w-3xl">
                          Longitudinal analysis of <span className="text-white font-semibold">{timelineConclusion.patientName}</span> over {timelineConclusion.totalDays} days shows
                          <span className="text-red-300 font-semibold"> {timelineConclusion.overallTrajectory.toLowerCase()}</span> from risk {timelineConclusion.startRisk} → {timelineConclusion.endRisk} (+{timelineConclusion.riskChange}),
                          wound 0 → {timelineConclusion.woundGrowth.to} cm², HbA1c {timelineConclusion.hba1cTrend.from}% → {timelineConclusion.hba1cTrend.to}%.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Key Insights */}
                      <div className="lg:col-span-2 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Wound Growth</p>
                            <p className="text-[22px] font-extrabold text-red-300 mt-1">{timelineConclusion.woundGrowth.to} cm²</p>
                            <p className="text-[12px] text-gray-400 mt-1">Avg {timelineConclusion.woundGrowth.growthRate} cm²/day • Double in {timelineConclusion.woundGrowth.doublingTime}d</p>
                          </div>
                          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Risk Escalation</p>
                            <p className="text-[22px] font-extrabold text-orange-300 mt-1">+{timelineConclusion.riskChange}</p>
                            <p className="text-[12px] text-gray-400 mt-1">{timelineConclusion.startRisk} → {timelineConclusion.endRisk} in {timelineConclusion.totalDays} days</p>
                          </div>
                          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">HbA1c Trend</p>
                            <p className="text-[22px] font-extrabold text-amber-300 mt-1">{timelineConclusion.hba1cTrend.change}</p>
                            <p className="text-[12px] text-gray-400 mt-1">{timelineConclusion.hba1cTrend.from}% → {timelineConclusion.hba1cTrend.to}% worsening</p>
                          </div>
                        </div>

                        <div>
                          <p className="text-[13px] font-bold text-white mb-3 flex items-center gap-2">
                            <Award className="w-4 h-4 text-amber-300" />
                            Key Clinical Insights
                          </p>
                          <div className="space-y-2.5">
                            {timelineConclusion.keyInsights.map((insight, i) => (
                              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                                <span className="w-6 h-6 rounded-full bg-white/10 text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                                <span className="text-[13px] text-gray-300 leading-relaxed">{insight}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Prediction cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="p-5 rounded-2xl bg-red-500/10 border border-red-500/20">
                            <p className="text-[11px] font-bold text-red-300 uppercase tracking-wider flex items-center gap-1.5">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              Without Intervention
                            </p>
                            <p className="text-[13px] text-red-100/80 leading-relaxed mt-2">{timelineConclusion.aiPrediction.withoutIntervention}</p>
                          </div>
                          <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                            <p className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                              <Heart className="w-3.5 h-3.5" />
                              With Intervention
                            </p>
                            <p className="text-[13px] text-emerald-100/80 leading-relaxed mt-2">{timelineConclusion.aiPrediction.withIntervention}</p>
                          </div>
                        </div>
                      </div>

                      {/* Right column — healing probability + actions */}
                      <div className="space-y-6">
                        <div className="p-6 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-sm text-center">
                          <p className="text-[12px] font-semibold text-gray-400 uppercase tracking-wider">Healing Probability</p>
                          <div className="relative w-32 h-32 mx-auto mt-4">
                            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
                              <circle cx="50" cy="50" r="42" fill="none" stroke="url(#grad)" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${(timelineConclusion.aiPrediction.healingProbability / 100) * (2 * Math.PI * 42)} ${2 * Math.PI * 42}`} />
                              <defs>
                                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                  <stop offset="0%" stopColor="#3b82f6" />
                                  <stop offset="100%" stopColor="#10b981" />
                                </linearGradient>
                              </defs>
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                              <span className="text-[28px] font-extrabold text-white leading-none">{timelineConclusion.aiPrediction.healingProbability}%</span>
                              <span className="text-[11px] text-gray-400 mt-1">with care</span>
                            </div>
                          </div>
                          <p className="text-[12px] text-gray-400 mt-3">78% probability of healing to Grade 1 within 3-4 weeks with specialist care</p>
                        </div>

                        <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10">
                          <p className="text-[12px] font-bold text-white uppercase tracking-wider mb-3">Immediate Actions</p>
                          <div className="space-y-2">
                            {timelineConclusion.recommendations.immediate.map((r, i) => (
                              <div key={i} className="flex items-start gap-2 text-[12px] text-gray-300">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                                <span>{r}</span>
                              </div>
                            ))}
                          </div>
                          <div className="mt-5 pt-4 border-t border-white/10">
                            <p className="text-[12px] font-bold text-white uppercase tracking-wider mb-3">Long-term</p>
                            <div className="space-y-2">
                              {timelineConclusion.recommendations.longTerm.map((r, i) => (
                                <div key={i} className="flex items-start gap-2 text-[12px] text-gray-400">
                                  <span className="w-1.5 h-1.5 rounded-full bg-gray-500 mt-2 flex-shrink-0" />
                                  <span>{r}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <button onClick={onViewAnalysis} className="w-full flex items-center justify-center gap-2 px-5 py-4 text-[14px] font-semibold text-white bg-gradient-to-r from-medical-600 to-emerald-600 rounded-2xl shadow-lg shadow-medical-600/20 hover:shadow-xl hover:-translate-y-0.5 transition-all">
                          <FileText className="w-5 h-5" />
                          View Full AI Report
                          <ShieldCheck className="w-4 h-4 opacity-60" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer meta */}
              <div className="mt-10 px-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-gray-400">
                <span>Patient: {patientProfile.id} • Timeline ID: TL-{patientProfile.id}-2025 • {timelineVisits.length} visits • {timelineConclusion.totalDays} days monitored • Model v2.4.1</span>
                <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> On-device • Encrypted • Offline-first • HIPAA Ready</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
