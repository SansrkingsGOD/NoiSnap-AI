import {
  Zap,
  LayoutDashboard,
  Users,
  CalendarDays,
  BarChart3,
  Brain,
  FileText,
  Settings,
  HelpCircle,
  AlertTriangle,
  Activity,
} from 'lucide-react';

interface SidebarProps {
  open: boolean;
  activeView: string;
  onChangeView: (view: string) => void;
}

const mainNav = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'patients', icon: Users, label: 'Patients' },
  { id: 'schedule', icon: CalendarDays, label: 'Schedule' },
  { id: 'ai-analysis', icon: Brain, label: 'AI Analysis' },
  { id: 'alerts', icon: AlertTriangle, label: 'Alerts', badge: 2 },
  { id: 'reports', icon: FileText, label: 'Timeline' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
] as const;

const bottomNav = [
  { id: 'activity', icon: Activity, label: 'Activity Log' },
  { id: 'settings', icon: Settings, label: 'Settings' },
  { id: 'help', icon: HelpCircle, label: 'Help & Support' },
] as const;

export default function Sidebar({ open, activeView, onChangeView }: SidebarProps) {
  return (
    <>
      {open && <div className="fixed inset-0 bg-gray-900/10 backdrop-blur-[2px] z-30 lg:hidden" onClick={() => onChangeView(activeView)} />}

      <aside
        className={`fixed top-0 left-0 z-40 h-full w-[272px] bg-white border-r border-gray-100 flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:translate-x-0 ${
          open ? 'translate-x-0 shadow-2xl shadow-gray-900/10' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center gap-2.5 px-6 h-[68px] border-b border-gray-100 flex-shrink-0">
          <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-medical-600 to-emerald-500 flex items-center justify-center shadow-[0_4px_12px_rgba(37,99,235,0.18)]">
            <Zap className="w-[18px] h-[18px] text-white" strokeWidth={2.5} />
          </div>
          <span className="text-[18px] font-bold text-gray-900 tracking-tight">
            NoiSnap<span className="gradient-text"> AI</span>
          </span>
          <span className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-gray-900 text-white tracking-wider">v2.4</span>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5 scrollbar-hide">
          <p className="mb-3 px-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Main</p>
          <div className="space-y-1">
            {mainNav.map((item: any) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onChangeView(item.id)}
                  className={`group flex items-center gap-3 w-full px-3 py-[10px] rounded-[12px] text-[13.5px] font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gray-900 text-white shadow-[0_2px_8px_rgba(0,0,0,0.12)]'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <item.icon
                    className={`w-[18px] h-[18px] shrink-0 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'}`}
                    strokeWidth={2}
                  />
                  <span className="flex-1 text-left tracking-tight">{item.label}</span>
                  {item.badge && (
                    <span className={`min-w-[20px] h-5 px-1 rounded-full text-[11px] font-bold flex items-center justify-center ${isActive ? 'bg-white text-gray-900' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="my-5 mx-3 h-px bg-gray-100" />

          <p className="mb-3 px-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">System</p>
          <div className="space-y-1">
            {bottomNav.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onChangeView(item.id)}
                  className={`group flex items-center gap-3 w-full px-3 py-[10px] rounded-[12px] text-[13.5px] font-medium transition-all ${
                    isActive ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className={`w-[18px] h-[18px] ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'}`} strokeWidth={2} />
                  <span className="tracking-tight">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-4">
          <div className="p-4 rounded-[16px] bg-gradient-to-br from-medical-50 via-medical-50 to-emerald-50 border border-medical-100/60">
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-medical-600 to-emerald-500 flex items-center justify-center shadow-sm">
                <Brain className="w-4 h-4 text-white" strokeWidth={2} />
              </div>
              <div>
                <span className="text-[13px] font-semibold text-gray-900 tracking-tight">AI Model v2.4.1</span>
                <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Live • 98.2% accuracy</p>
              </div>
            </div>
            <p className="text-[12px] text-gray-500 leading-relaxed">Edge-optimized TFLite with IWGDF grading. Offline inference in 3.2s avg.</p>
          </div>
          <p className="text-[11px] text-gray-400 text-center mt-3">© 2025 NoiSnap AI • HIPAA Ready</p>
        </div>
      </aside>
    </>
  );
}
