import {
  AlertTriangle,
  TrendingUp,
  Eye,
  Clock,
  CheckCircle2,
  ArrowRight,
  Bell,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { aiAlerts } from '../../data/mockData';

const typeConfig = {
  risk_escalation: {
    icon: TrendingUp,
    label: 'Risk Escalation',
    iconColor: 'text-red-500',
    iconBg: 'bg-red-50',
  },
  new_finding: {
    icon: Eye,
    label: 'New Finding',
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-50',
  },
  missed_followup: {
    icon: Clock,
    label: 'Missed Follow-up',
    iconColor: 'text-orange-500',
    iconBg: 'bg-orange-50',
  },
  referral_needed: {
    icon: ShieldAlert,
    label: 'Referral Needed',
    iconColor: 'text-red-600',
    iconBg: 'bg-red-50',
  },
  improvement: {
    icon: Sparkles,
    label: 'Improvement',
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50',
  },
};

const severityColors = {
  critical: {
    badge: 'bg-red-50 text-red-600 border-red-100',
    stripe: 'bg-red-500',
  },
  warning: {
    badge: 'bg-amber-50 text-amber-600 border-amber-100',
    stripe: 'bg-amber-500',
  },
  success: {
    badge: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    stripe: 'bg-emerald-500',
  },
  info: {
    badge: 'bg-medical-50 text-medical-600 border-medical-100',
    stripe: 'bg-medical-500',
  },
};

export default function AIAlerts() {
  const unreadCount = aiAlerts.filter((a) => !a.isRead).length;

  const formatTimestamp = (ts: string) => {
    const date = new Date(ts);
    const now = new Date('2025-01-15T12:00:00');
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-medical-500 to-medical-600 flex items-center justify-center shadow-sm">
              <Bell className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-gray-900">Recent AI Alerts</h3>
              <p className="text-[13px] text-gray-400 mt-0.5">{unreadCount} unread alerts</p>
            </div>
          </div>
          <button className="flex items-center gap-1 text-[13px] font-semibold text-medical-600 hover:text-medical-700 transition-colors">
            View All
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="divide-y divide-gray-50">
        {aiAlerts.map((alert) => {
          const config = typeConfig[alert.type];
          const colors = severityColors[alert.severity];
          const Icon = config.icon;

          return (
            <div
              key={alert.id}
              className={`group relative px-6 py-5 hover:bg-gray-50/30 transition-all cursor-pointer ${
                !alert.isRead ? 'bg-medical-50/10' : ''
              }`}
            >
              {/* Left severity stripe */}
              <div className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full ${colors.stripe} ${
                !alert.isRead ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'
              } transition-opacity`} />

              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`w-10 h-10 rounded-xl ${config.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${config.iconColor}`} strokeWidth={2} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="text-[14px] font-semibold text-gray-900">{alert.patientName}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${colors.badge}`}>
                      {config.label}
                    </span>
                    {!alert.isRead && (
                      <span className="w-2 h-2 rounded-full bg-medical-500 animate-pulse" />
                    )}
                  </div>
                  <p className="text-[13px] text-gray-500 leading-relaxed line-clamp-2">
                    {alert.message}
                  </p>
                  <div className="flex items-center gap-4 mt-3">
                    <span className="text-[12px] text-gray-400">{formatTimestamp(alert.timestamp)}</span>
                    <span className="text-[12px] text-gray-300">•</span>
                    <span className="text-[12px] text-gray-400">{alert.patientId}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex-shrink-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {alert.severity === 'critical' && (
                    <button className="px-3 py-1.5 text-[11px] font-semibold text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors shadow-sm">
                      Urgent
                    </button>
                  )}
                  <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-[12px] text-gray-500">
              <span className="font-semibold text-gray-700">2 critical</span> alerts require immediate attention
            </span>
          </div>
          <button className="text-[12px] font-semibold text-medical-600 hover:text-medical-700 transition-colors">
            Mark all as read
          </button>
        </div>
      </div>
    </div>
  );
}
