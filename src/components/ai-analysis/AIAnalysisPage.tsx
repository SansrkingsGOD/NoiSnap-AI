import { useState } from 'react';
import {
  ArrowLeft,
  Brain,
  Sparkles,
  ShieldAlert,
  Clock,
  Zap,
  Download,
  Share2,
  Award,
  Activity,
} from 'lucide-react';
import Sidebar from '../dashboard/Sidebar';
import DashboardTopNav from '../dashboard/DashboardTopNav';
import ComparisonSlider from './ComparisonSlider';
import RiskOverview from './RiskOverview';
import ProgressionMetrics from './ProgressionMetrics';
import ExplainableSection from './ExplainableSection';
import ActionReferral from './ActionReferral';
import { aiAnalysisData } from '../../data/aiAnalysisData';
import { patientProfile } from '../../data/patientDetailData';

type TabId = 'analysis' | 'comparison' | 'explainable' | 'actions';

const tabs: { id: TabId; label: string; icon: typeof Brain; count?: string }[] = [
  { id: 'analysis',    label: 'Full Analysis', icon: Brain,     count: 'Flagship' },
  { id: 'comparison',  label: 'Comparison',    icon: Activity },
  { id: 'explainable', label: 'Explainable AI',icon: Sparkles },
  { id: 'actions',     label: 'Actions & Referral', icon: ShieldAlert },
];

interface AIAnalysisPageProps {
  onBack: () => void;
  onSelectPatient?: () => void;
  onViewTimeline?: () => void;
}

export default function AIAnalysisPage({ onBack, onViewTimeline }: AIAnalysisPageProps) {
  void onViewTimeline;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('ai-analysis');
  const [activeTab, setActiveTab] = useState<TabId>('analysis');

  const data = aiAnalysisData;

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

        <main className="flex-1 p-4 lg:p-8 max-w-[1600px] mx-auto w-full">
          {/* Breadcrumb */}
          <div className="mb-5 animate-fade-in-up">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={onBack}
                  className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-white border border-transparent hover:border-gray-200 transition-all"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2 text-[13px]">
                  <button onClick={onBack} className="text-gray-400 hover:text-medical-600 transition-colors font-medium">
                    Dashboard
                  </button>
                  <span className="text-gray-300">/</span>
                  <span className="text-gray-400 font-medium">{patientProfile.name}</span>
                  <span className="text-gray-300">/</span>
                  <span className="text-gray-900 font-semibold flex items-center gap-2">
                    AI Analysis
                    <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-medical-600 to-emerald-600 text-white text-[10px] font-bold tracking-wider">
                      FLAGSHIP
                    </span>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2.5 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-white border border-gray-200 transition-all">
                  <Share2 className="w-4 h-4" />
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <Download className="w-4 h-4" />
                  Export PDF
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-white bg-gradient-to-r from-medical-600 to-emerald-600 rounded-xl shadow-md hover:shadow-lg transition-all">
                  <Award className="w-4 h-4" />
                  Clinical Report
                </button>
              </div>
            </div>
          </div>

          {/* Flagship Hero Header */}
          <div className="relative mb-8 rounded-[24px] bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 overflow-hidden animate-fade-in-up delay-100" style={{ opacity: 0 }}>
            {/* Background effects */}
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-medical-600/20 to-transparent blur-3xl" />
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-emerald-600/15 to-transparent blur-3xl" />
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                  backgroundSize: '24px 24px',
                }}
              />
            </div>

            <div className="relative p-6 lg:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-medical-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-medical-600/20 flex-shrink-0">
                    <Brain className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h1 className="text-[22px] lg:text-[28px] font-extrabold text-white tracking-tight">
                        AI Progression Analysis
                      </h1>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-semibold text-white/80">
                        <Zap className="w-3 h-3 text-amber-300" />
                        {data.modelVersion}
                      </span>
                    </div>
                    <p className="text-[14px] text-gray-400 mt-1.5">
                      Longitudinal comparison of <span className="text-white font-semibold">{patientProfile.name}</span> • {data.progression.daysBetween} days apart • {data.images.previous.date} → {data.images.current.date}
                    </p>
                    <div className="flex items-center gap-4 mt-3">
                      <span className="flex items-center gap-1.5 text-[12px] text-gray-400">
                        <Clock className="w-3.5 h-3.5" />
                        Analyzed {new Date(data.analysisTimestamp).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })} • {data.processingTimeMs}ms
                      </span>
                      <span className="flex items-center gap-1.5 text-[12px] font-semibold text-emerald-300">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        {data.riskAssessment.confidence}% confidence
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="text-right">
                    <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Overall Risk</p>
                    <p className="text-[28px] font-extrabold text-red-400 leading-none mt-1">{data.riskAssessment.overallScore}<span className="text-[16px] text-gray-500">/100</span></p>
                    <p className="text-[12px] font-semibold text-red-300 mt-1">{data.riskAssessment.overallLevel} • Grade 2 Worsening</p>
                  </div>
                  <div className="w-[72px] h-[72px] relative">
                    <svg viewBox="0 0 72 72" className="w-full h-full -rotate-90">
                      <circle cx="36" cy="36" r="28" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
                      <circle
                        cx="36" cy="36" r="28" fill="none"
                        stroke="#ef4444" strokeWidth="6" strokeLinecap="round"
                        strokeDasharray={`${(data.riskAssessment.overallScore / 100) * (2 * Math.PI * 28)} ${2 * Math.PI * 28}`}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[16px] font-extrabold text-white">{data.riskAssessment.overallScore}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key metrics strip */}
              <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { label: 'Area Increase', value: `+${data.progression.areaChange.percent}%`, sub: `${data.images.previous.measurements.area} → ${data.images.current.measurements.area} cm²`, color: 'text-red-300' },
                  { label: 'Depth Increase', value: `+${data.progression.depthChange.percent}%`, sub: `${data.images.previous.measurements.depth} → ${data.images.current.measurements.depth} mm`, color: 'text-red-300' },
                  { label: 'Growth Rate', value: `${data.progression.dailyGrowthRate} cm²/day`, sub: '65% above critical threshold', color: 'text-amber-300' },
                  { label: 'Confidence', value: `${data.riskAssessment.confidence}%`, sub: `Model ${data.modelVersion}`, color: 'text-emerald-300' },
                ].map((metric) => (
                  <div key={metric.label} className="p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                    <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{metric.label}</p>
                    <p className={`text-[16px] font-extrabold mt-1 ${metric.color}`}>{metric.value}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5 truncate">{metric.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-6 animate-fade-in-up delay-200" style={{ opacity: 0 }}>
            <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-hide bg-white rounded-2xl border border-gray-100 shadow-sm p-1.5">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold rounded-xl whitespace-nowrap transition-all duration-200 ${
                      isActive ? 'bg-medical-50 text-medical-700 shadow-sm' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <tab.icon className={`w-4 h-4 ${isActive ? 'text-medical-600' : 'text-gray-400'}`} />
                    {tab.label}
                    {tab.count && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${isActive ? 'bg-medical-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          {activeTab === 'analysis' && (
            <div className="space-y-6">
              {/* Row 1: Comparison Slider + Risk Overview */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                  <ComparisonSlider />
                </div>
                <div className="xl:col-span-1">
                  <RiskOverview />
                </div>
              </div>

              {/* Row 2: Progression + Explainable */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <ProgressionMetrics />
                <ExplainableSection />
              </div>

              {/* Row 3: Actions & Referral */}
              <ActionReferral />
            </div>
          )}

          {activeTab === 'comparison' && (
            <div className="space-y-6">
              <ComparisonSlider />
              <ProgressionMetrics />
            </div>
          )}

          {activeTab === 'explainable' && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <ExplainableSection />
              </div>
              <div className="xl:col-span-1">
                <RiskOverview />
              </div>
            </div>
          )}

          {activeTab === 'actions' && (
            <div className="max-w-[800px]">
              <ActionReferral />
            </div>
          )}

          {/* Footer */}
          <div className="mt-8 pb-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-2">
              <p className="text-[11px] text-gray-400">
                Analysis ID: {data.analysisId} • Patient: {data.patientId} • Model: {data.modelVersion} • {data.processingTimeMs}ms processing
              </p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] text-gray-400">Edge AI • On-device • Encrypted • HIPAA Ready</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
