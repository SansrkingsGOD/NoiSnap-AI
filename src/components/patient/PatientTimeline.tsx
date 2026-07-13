import {
  Camera,
  Brain,
  FileText,
  Activity,
  Mic,
  TestTube,
  Pill,
  AlertTriangle,
} from 'lucide-react';
import { timeline } from '../../data/patientDetailData';

const typeConfig = {
  screening:  { icon: Activity,       color: 'bg-medical-500',  ring: 'ring-medical-100' },
  referral:   { icon: FileText,       color: 'bg-violet-500',   ring: 'ring-violet-100'  },
  ai_alert:   { icon: Brain,          color: 'bg-red-500',      ring: 'ring-red-100'     },
  treatment:  { icon: Pill,           color: 'bg-emerald-500',  ring: 'ring-emerald-100' },
  lab_result: { icon: TestTube,       color: 'bg-amber-500',    ring: 'ring-amber-100'   },
  voice_note: { icon: Mic,            color: 'bg-sky-500',      ring: 'ring-sky-100'     },
  photo:      { icon: Camera,         color: 'bg-rose-500',     ring: 'ring-rose-100'    },
};

const severityBadge = {
  info:     'bg-medical-50 text-medical-700 border-medical-100',
  warning:  'bg-amber-50 text-amber-700 border-amber-100',
  critical: 'bg-red-50 text-red-600 border-red-100',
  success:  'bg-emerald-50 text-emerald-700 border-emerald-100',
};

export default function PatientTimeline() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-fade-in-up delay-300" style={{ opacity: 0 }}>
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center shadow-sm">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-gray-900">Patient Timeline</h3>
              <p className="text-[13px] text-gray-400 mt-0.5">Longitudinal care history</p>
            </div>
          </div>
          <span className="text-[12px] font-medium text-gray-400">{timeline.length} events</span>
        </div>
      </div>

      <div className="p-6">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-gray-200 via-gray-200 to-transparent" />

          <div className="space-y-0">
            {timeline.map((event, i) => {
              const cfg = typeConfig[event.type];
              const Icon = cfg.icon;
              const showDateHeader = i === 0 || timeline[i - 1].date !== event.date;

              return (
                <div key={event.id}>
                  {showDateHeader && (
                    <div className="relative flex items-center gap-3 mb-3 mt-1">
                      <div className="w-10 flex justify-center">
                        <div className="w-3 h-3 rounded-full bg-gray-200 ring-4 ring-white z-10" />
                      </div>
                      <span className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">
                        {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                    </div>
                  )}

                  <div className="group relative flex gap-4 pb-6 last:pb-0">
                    {/* Icon */}
                    <div className="flex-shrink-0 w-10 flex justify-center">
                      <div className={`relative z-10 w-8 h-8 rounded-xl ${cfg.color} flex items-center justify-center ring-4 ring-white shadow-sm transition-transform group-hover:scale-110`}>
                        <Icon className="w-4 h-4 text-white" strokeWidth={2} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 pb-0 group-hover:bg-gray-50/50 -mx-2 px-2 py-2 -mt-2 rounded-xl transition-colors">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-[14px] font-semibold text-gray-900">{event.title}</span>
                        {event.severity && (
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${severityBadge[event.severity]}`}>
                            {event.severity}
                          </span>
                        )}
                        {event.riskScore !== undefined && (
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                            event.riskScore >= 80 ? 'bg-red-100 text-red-700' :
                            event.riskScore >= 50 ? 'bg-orange-100 text-orange-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            Score: {event.riskScore}
                          </span>
                        )}
                      </div>

                      <p className="text-[13px] text-gray-500 leading-relaxed">{event.description}</p>

                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-[11px] text-gray-400">{event.time}</span>
                        <span className="text-gray-300">•</span>
                        <span className="text-[11px] text-gray-400">{event.by}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
          <span className="text-[12px] text-gray-500">
            <span className="font-semibold text-gray-700">3 escalations</span> in past 30 days
          </span>
        </div>
        <button className="text-[12px] font-semibold text-medical-600 hover:text-medical-700 transition-colors">
          Export Timeline
        </button>
      </div>
    </div>
  );
}
