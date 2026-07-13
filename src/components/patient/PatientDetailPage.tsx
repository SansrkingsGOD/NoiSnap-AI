import { useState } from 'react';
import {
  ArrowLeft,
  Share2,
  Printer,
  Camera,
  Brain,
  Clock,
  GitBranch,
  FileText,
  Mic,
  Pill,
} from 'lucide-react';
import PatientProfileCard from './PatientProfileCard';
import WoundComparison from './WoundComparison';
import AISummaryCard from './AISummaryCard';
import PatientTimeline from './PatientTimeline';
import MedicalHistoryCard from './MedicalHistory';
import VisitHistory from './VisitHistory';
import VoiceNotesCard from './VoiceNotes';
import TreatmentNotesCard from './TreatmentNotes';
import ReferralStatusCard from './ReferralStatus';
import { patientProfile } from '../../data/patientDetailData';
import Sidebar from '../dashboard/Sidebar';
import DashboardTopNav from '../dashboard/DashboardTopNav';

type TabId = 'overview' | 'wounds' | 'timeline' | 'medical' | 'visits' | 'voice' | 'treatment' | 'referrals';

const tabs: { id: TabId; label: string; icon: typeof Camera }[] = [
  { id: 'overview',  label: 'Overview',   icon: FileText },
  { id: 'wounds',    label: 'Wounds',     icon: Camera },
  { id: 'timeline',  label: 'Timeline',   icon: Clock },
  { id: 'medical',   label: 'Medical',    icon: Pill },
  { id: 'visits',    label: 'Visits',     icon: Brain },
  { id: 'voice',     label: 'Voice',      icon: Mic },
  { id: 'treatment', label: 'Treatment',  icon: Pill },
  { id: 'referrals', label: 'Referrals',  icon: GitBranch },
];

interface PatientDetailPageProps {
  onBack: () => void;
  onNewVisit?: () => void;
  onViewAI?: () => void;
  onViewTimeline?: () => void;
}

export default function PatientDetailPage({ onBack, onNewVisit, onViewAI, onViewTimeline }: PatientDetailPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('patients');
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  const riskBadge =
    patientProfile.riskLevel === 'Critical' ? 'bg-red-500' :
    patientProfile.riskLevel === 'High' ? 'bg-orange-500' :
    patientProfile.riskLevel === 'Moderate' ? 'bg-amber-500' : 'bg-emerald-500';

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

        <main className="flex-1 p-4 lg:p-8">
          {/* Breadcrumb + Actions */}
          <div className="mb-6 animate-fade-in-up">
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
                  <button onClick={onBack} className="text-gray-400 hover:text-medical-600 transition-colors font-medium">
                    Patients
                  </button>
                  <span className="text-gray-300">/</span>
                  <span className="text-gray-900 font-semibold flex items-center gap-2">
                    {patientProfile.name}
                    <span className={`w-2 h-2 rounded-full ${riskBadge}`} />
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2.5 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-white border border-gray-200 transition-all">
                  <Share2 className="w-4 h-4" />
                </button>
                <button className="p-2.5 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-white border border-gray-200 transition-all">
                  <Printer className="w-4 h-4" />
                </button>
                <button onClick={onViewAI} className="flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-white bg-gradient-to-r from-violet-600 to-medical-600 rounded-xl hover:from-violet-700 hover:to-medical-700 transition-all shadow-md shadow-violet-600/20 hover:shadow-lg hover:-translate-y-0.5">
                  <span className="text-[14px]">🧠</span>
                  AI Analysis
                </button>
                <button onClick={onViewTimeline} className="flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-white bg-gradient-to-r from-violet-600 to-violet-700 rounded-xl hover:from-violet-700 hover:to-violet-800 transition-all shadow-md shadow-violet-600/20">
                  ⏳ Timeline
                </button>
                <button onClick={onNewVisit} className="flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-white bg-gradient-to-r from-medical-600 to-emerald-600 rounded-xl hover:from-medical-700 hover:to-emerald-700 transition-all shadow-md shadow-medical-600/20 hover:shadow-lg hover:-translate-y-0.5">
                  <Camera className="w-4 h-4" />
                  New Visit
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-6 animate-fade-in-up delay-100" style={{ opacity: 0 }}>
            <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-hide bg-white rounded-2xl border border-gray-100 shadow-sm p-1.5">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold rounded-xl whitespace-nowrap transition-all duration-200 ${
                      isActive
                        ? 'bg-medical-50 text-medical-700 shadow-sm'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <tab.icon className={`w-4 h-4 ${isActive ? 'text-medical-600' : 'text-gray-400'}`} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Top: Profile + Wound */}
              <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
                <div className="xl:col-span-2">
                  <PatientProfileCard />
                </div>
                <div className="xl:col-span-3">
                  <WoundComparison />
                </div>
              </div>

              {/* AI Summary full width */}
              <AISummaryCard />

              {/* Bottom grid: Timeline + Medical + Referrals */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-1">
                  <PatientTimeline />
                </div>
                <div className="xl:col-span-1">
                  <MedicalHistoryCard />
                </div>
                <div className="xl:col-span-1 space-y-6">
                  <ReferralStatusCard />
                  <VoiceNotesCard />
                </div>
              </div>

              {/* Visit + Treatment Row */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <VisitHistory />
                <TreatmentNotesCard />
              </div>
            </div>
          )}

          {activeTab === 'wounds' && (
            <div className="space-y-6">
              <PatientProfileCard />
              <WoundComparison />
              <AISummaryCard />
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <PatientTimeline />
              </div>
              <div className="xl:col-span-1">
                <PatientProfileCard />
              </div>
            </div>
          )}

          {activeTab === 'medical' && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <MedicalHistoryCard />
              </div>
              <div className="xl:col-span-1">
                <PatientProfileCard />
              </div>
            </div>
          )}

          {activeTab === 'visits' && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <VisitHistory />
              </div>
              <div className="xl:col-span-1">
                <PatientProfileCard />
              </div>
            </div>
          )}

          {activeTab === 'voice' && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <VoiceNotesCard />
              </div>
              <div className="xl:col-span-1">
                <PatientProfileCard />
              </div>
            </div>
          )}

          {activeTab === 'treatment' && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <TreatmentNotesCard />
              </div>
              <div className="xl:col-span-1">
                <PatientProfileCard />
              </div>
            </div>
          )}

          {activeTab === 'referrals' && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <ReferralStatusCard />
              </div>
              <div className="xl:col-span-1">
                <PatientProfileCard />
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="mt-8 pb-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
              <p className="text-[12px] text-gray-400">
                Patient record ID: {patientProfile.id} • Registered: {new Date(patientProfile.registeredDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
              <p className="text-[12px] text-gray-400">
                NoiSnap AI v2.4.1 • Last synced: Just now
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
