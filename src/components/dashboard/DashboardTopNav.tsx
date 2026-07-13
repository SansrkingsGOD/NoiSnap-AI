import { useState } from 'react';
import { Search, Bell, Zap, ChevronDown, Menu, X, Settings, LogOut, User } from 'lucide-react';
import { aiAlerts } from '../../data/mockData';

interface DashboardTopNavProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export default function DashboardTopNav({ sidebarOpen, onToggleSidebar }: DashboardTopNavProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const unreadCount = aiAlerts.filter((a) => !a.isRead).length;

  return (
    <header className="sticky top-0 z-40 glass-strong border-b border-gray-100">
      <div className="flex items-center justify-between h-[68px] px-4 lg:px-8">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <button onClick={onToggleSidebar} className="lg:hidden p-2 rounded-[10px] text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors">
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-medical-600 to-emerald-500 flex items-center justify-center shadow-sm">
              <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-[17px] font-bold text-gray-900 tracking-tight">
              NoiSnap<span className="gradient-text"> AI</span>
            </span>
          </div>

          <div className={`hidden sm:flex items-center flex-1 max-w-[420px] transition-all duration-300 ${searchFocused ? 'max-w-[520px]' : ''}`}>
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-gray-400" strokeWidth={1.8} />
              <input
                type="text"
                placeholder="Search patients, villages, reports…"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className={`w-full pl-10 pr-[88px] py-[10px] text-[13.5px] bg-gray-50 border rounded-[12px] outline-none transition-all placeholder:text-gray-400 tracking-tight ${
                  searchFocused ? 'border-medical-300 bg-white shadow-[0_0_0_4px_rgba(37,99,235,0.08)]' : 'border-gray-200 hover:border-gray-300 hover:bg-white'
                }`}
              />
              <kbd className="hidden md:inline-flex absolute right-2 top-1/2 -translate-y-1/2 items-center px-2 py-1 text-[11px] font-medium text-gray-400 bg-white border border-gray-200 rounded-[6px] shadow-sm">⌘K</kbd>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button className="sm:hidden p-2.5 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100">
            <Search className="w-[20px] h-[20px]" strokeWidth={1.8} />
          </button>

          <div className="relative">
            <button
              onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
              className={`relative p-2.5 rounded-[12px] transition-all ${showNotifications ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'}`}
            >
              <Bell className="w-[20px] h-[20px]" strokeWidth={1.8} />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 text-[11px] font-bold text-white bg-red-500 rounded-full flex items-center justify-center ring-2 ring-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                <div className="absolute right-0 top-full mt-2 w-[380px] max-h-[480px] overflow-hidden bg-white rounded-[20px] shadow-[0_16px_48px_rgba(0,0,0,0.12)] border border-gray-100 z-50 animate-scale-in flex flex-col">
                  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="text-[14px] font-bold text-gray-900 tracking-tight">Notifications</h3>
                    <span className="text-[11px] font-semibold text-white bg-gray-900 px-2.5 py-1 rounded-full">{unreadCount} new</span>
                  </div>
                  <div className="overflow-y-auto flex-1 divide-y divide-gray-50">
                    {aiAlerts.slice(0, 5).map((alert) => (
                      <div key={alert.id} className={`px-5 py-4 hover:bg-gray-50/80 transition-colors cursor-pointer ${!alert.isRead ? 'bg-medical-50/30' : ''}`}>
                        <div className="flex gap-3">
                          <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${alert.severity === 'critical' ? 'bg-red-500 animate-pulse' : alert.severity === 'warning' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[13px] font-semibold text-gray-900 truncate">{alert.patientName}</span>
                              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-gray-100 text-gray-600 capitalize">{alert.type.replace('_',' ')}</span>
                            </div>
                            <p className="text-[12.5px] text-gray-500 leading-[1.5] line-clamp-2">{alert.message}</p>
                            <p className="text-[11px] text-gray-400 mt-1.5">{new Date(alert.timestamp).toLocaleString('en-IN', { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' })}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-gray-100 bg-gray-50/50">
                    <button className="w-full text-[13px] font-semibold text-gray-700 hover:text-gray-900 py-2 rounded-xl hover:bg-white border border-transparent hover:border-gray-200 transition-all">View All Alerts</button>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="w-px h-6 bg-gray-200 mx-1 hidden sm:block" />

          <div className="relative">
            <button onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }} className={`flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-[12px] transition-all ${showProfile ? 'bg-gray-100' : 'hover:bg-gray-50'}`}>
              <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-medical-600 to-emerald-500 flex items-center justify-center text-white text-[12px] font-bold shadow-sm">AD</div>
              <div className="hidden sm:block text-left leading-tight">
                <p className="text-[13px] font-semibold text-gray-900 tracking-tight">Anita Devi</p>
                <p className="text-[11px] text-gray-500">ASHA Worker</p>
              </div>
              <ChevronDown className="hidden sm:block w-4 h-4 text-gray-400" strokeWidth={1.8} />
            </button>

            {showProfile && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowProfile(false)} />
                <div className="absolute right-0 top-full mt-2 w-60 bg-white rounded-[16px] shadow-[0_16px_48px_rgba(0,0,0,0.12)] border border-gray-100 z-50 animate-scale-in overflow-hidden">
                  <div className="px-4 py-3.5">
                    <p className="text-[13.5px] font-semibold text-gray-900 tracking-tight">Anita Devi</p>
                    <p className="text-[12px] text-gray-500">PHC Sunderpura, Jaipur</p>
                  </div>
                  <div className="h-px bg-gray-100" />
                  <div className="py-1.5">
                    {[{ icon: User, label: 'My Profile' }, { icon: Settings, label: 'Settings' }].map((i) => (
                      <button key={i.label} className="flex items-center gap-2.5 w-full px-4 py-2.5 text-[13px] font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">
                        <i.icon className="w-[16px] h-[16px]" strokeWidth={1.8} />{i.label}
                      </button>
                    ))}
                  </div>
                  <div className="h-px bg-gray-100" />
                  <div className="py-1.5">
                    <button className="flex items-center gap-2.5 w-full px-4 py-2.5 text-[13px] font-medium text-red-600 hover:bg-red-50 transition-colors"><LogOut className="w-[16px] h-[16px]" strokeWidth={1.8} />Sign Out</button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
