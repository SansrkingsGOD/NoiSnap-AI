import { Calendar, Clock, MapPin, ChevronRight } from 'lucide-react';
import { followUps } from '../../data/mockData';

const riskDots = {
  Low: 'bg-emerald-500',
  Moderate: 'bg-amber-500',
  High: 'bg-orange-500',
  Critical: 'bg-red-500',
};

const riskBadge = {
  Low: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  Moderate: 'bg-amber-50 text-amber-700 border-amber-100',
  High: 'bg-orange-50 text-orange-700 border-orange-100',
  Critical: 'bg-red-50 text-red-600 border-red-100',
};

const typeBadge: Record<string, string> = {
  'Routine Screening': 'bg-medical-50 text-medical-700',
  'Post-Referral': 'bg-violet-50 text-violet-700',
  'Wound Check': 'bg-rose-50 text-rose-700',
  'Neuropathy Test': 'bg-amber-50 text-amber-700',
};

export default function FollowUpSchedule() {
  // Group by date
  const grouped = followUps.reduce<Record<string, typeof followUps>>((acc, fu) => {
    if (!acc[fu.date]) acc[fu.date] = [];
    acc[fu.date].push(fu);
    return acc;
  }, {});

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date('2025-01-19');
    const tomorrow = new Date('2025-01-20');
    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-[17px] font-bold text-gray-900">Upcoming Follow-ups</h3>
            <p className="text-[13px] text-gray-400 mt-0.5">{followUps.length} scheduled visits</p>
          </div>
          <button className="flex items-center gap-1 text-[13px] font-semibold text-medical-600 hover:text-medical-700 transition-colors">
            <Calendar className="w-3.5 h-3.5" />
            View Calendar
          </button>
        </div>
      </div>

      <div className="divide-y divide-gray-50">
        {Object.entries(grouped).map(([date, visits]) => (
          <div key={date}>
            {/* Date header */}
            <div className="px-6 py-2.5 bg-gray-50/50">
              <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">
                {formatDate(date)}
                <span className="text-gray-400 ml-2 font-normal normal-case tracking-normal">
                  {new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </p>
            </div>

            {/* Visits */}
            {visits.map((visit) => (
              <div
                key={visit.id}
                className="group px-6 py-4 hover:bg-gray-50/30 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  {/* Time pill */}
                  <div className="flex-shrink-0 w-[72px]">
                    <div className="flex items-center gap-1.5 text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span className="text-[13px] font-semibold">{visit.time}</span>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  <div className="flex-shrink-0 mt-1.5">
                    <div className={`w-3 h-3 rounded-full ${riskDots[visit.riskLevel]} ring-4 ring-white`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-[14px] font-semibold text-gray-900 truncate group-hover:text-medical-700 transition-colors">
                        {visit.patientName}
                      </p>
                      <span className={`hidden sm:inline-flex px-2 py-0.5 text-[10px] font-semibold rounded-md border ${riskBadge[visit.riskLevel]}`}>
                        {visit.riskLevel}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${typeBadge[visit.type] || 'bg-gray-100 text-gray-600'}`}>
                        {visit.type}
                      </span>
                      <span className="flex items-center gap-1 text-[12px] text-gray-400">
                        <MapPin className="w-3 h-3" />
                        {visit.village}
                      </span>
                      <span className="text-[12px] text-gray-400">• {visit.ashaWorker}</span>
                    </div>
                  </div>

                  {/* Arrow */}
                  <button className="flex-shrink-0 p-1.5 rounded-lg text-gray-300 group-hover:text-medical-600 group-hover:bg-medical-50 transition-all">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
