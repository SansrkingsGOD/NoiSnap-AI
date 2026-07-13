import { useState } from 'react';
import DashboardTopNav from './DashboardTopNav';
import Sidebar from './Sidebar';
import StatCards from './StatCards';
import PatientsTable from './PatientsTable';
import RiskChart from './RiskChart';
import FollowUpSchedule from './FollowUpSchedule';
import QuickActions from './QuickActions';
import AIAlerts from './AIAlerts';
import {
  CalendarDays,
  MapPin,
  Wifi,
  WifiOff,
  Footprints,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';

interface DashboardProps {
  onSelectPatient?: () => void;
  onNewVisit?: () => void;
}

export default function Dashboard({ onSelectPatient, onNewVisit }: DashboardProps) {
  void onSelectPatient;
  void onNewVisit;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');

  const today = new Date('2025-01-15');
  const formattedDate = today.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        activeView={activeView}
        onChangeView={(view) => {
          setActiveView(view);
          setSidebarOpen(false);
        }}
      />

      {/* Main content */}
      <div className="lg:ml-[260px] min-h-screen flex flex-col">
        {/* Top Nav */}
        <DashboardTopNav
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8">
          {/* Page Header */}
          <div className="mb-6 animate-fade-in-up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="text-[28px] lg:text-[32px] font-extrabold text-gray-900 tracking-tight">
                  Good Morning, Anita 👋
                </h1>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <CalendarDays className="w-3.5 h-3.5" />
                    <span className="text-[13px] font-medium">{formattedDate}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <MapPin className="w-3.5 h-3.5" />
                    <span className="text-[13px] font-medium">PHC Sunderpura, Jaipur</span>
                  </div>
                </div>
              </div>

              {/* Connection status & quick info */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-gray-100 shadow-sm">
                  <Wifi className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-[12px] font-semibold text-emerald-700">Online</span>
                  <span className="text-[12px] text-gray-400">• Synced 2m ago</span>
                </div>
                <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-gray-100 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[12px] font-semibold text-gray-700">AI Model Active</span>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Summary Strip */}
          <div className="mb-8 animate-fade-in-up delay-100" style={{ opacity: 0 }}>
            <div className="flex items-center gap-4 overflow-x-auto pb-1 scrollbar-hide">
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-medical-50 to-medical-100/50 border border-medical-100/50 flex-shrink-0">
                <Footprints className="w-4 h-4 text-medical-600" />
                <span className="text-[13px] font-semibold text-medical-800">6 screenings today</span>
              </div>
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-50 to-red-100/50 border border-red-100/50 flex-shrink-0">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span className="text-[13px] font-semibold text-red-700">2 urgent referrals pending</span>
              </div>
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-50 to-emerald-100/50 border border-emerald-100/50 flex-shrink-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="text-[13px] font-semibold text-emerald-700">4 follow-ups completed</span>
              </div>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="mb-8">
            <StatCards />
          </div>

          {/* Main Grid: Table + Chart */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
            {/* Patients Table - wider */}
            <div className="xl:col-span-2 animate-fade-in-up delay-200" style={{ opacity: 0 }}>
              <PatientsTable />
            </div>

            {/* Risk Chart */}
            <div className="xl:col-span-1 animate-fade-in-up delay-300" style={{ opacity: 0 }}>
              <RiskChart />
            </div>
          </div>

          {/* Second Row: Follow-ups + Quick Actions + AI Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
            {/* Follow-up Schedule */}
            <div className="animate-fade-in-up delay-400" style={{ opacity: 0 }}>
              <FollowUpSchedule />
            </div>

            {/* Quick Actions */}
            <div className="animate-fade-in-up delay-500" style={{ opacity: 0 }}>
              <QuickActions />
            </div>

            {/* AI Alerts — spans full on lg, third column on xl */}
            <div className="lg:col-span-2 xl:col-span-1 animate-fade-in-up delay-600" style={{ opacity: 0 }}>
              <AIAlerts />
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 pb-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
              <p className="text-[12px] text-gray-400">
                © 2025 NoiSnap AI. Diabetic Foot Monitoring Platform v2.4.1
              </p>
              <div className="flex items-center gap-1.5">
                <WifiOff className="w-3 h-3 text-gray-400" />
                <span className="text-[12px] text-gray-400">Offline mode available</span>
                <span className="text-gray-300 mx-2">•</span>
                <span className="text-[12px] text-gray-400">Last backup: 15 Jan 2025, 11:30 AM</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
