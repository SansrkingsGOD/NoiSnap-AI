import { GitBranch, Clock, CheckCircle2, AlertTriangle, ArrowRight, Building2, User, FileText } from 'lucide-react';
import { referralRecords } from '../../data/patientDetailData';

const statusConfig = {
  Pending:   { color: 'bg-amber-50 text-amber-700 border-amber-100',    dot: 'bg-amber-500',   icon: Clock },
  Accepted:  { color: 'bg-medical-50 text-medical-700 border-medical-100', dot: 'bg-medical-500', icon: CheckCircle2 },
  Completed: { color: 'bg-emerald-50 text-emerald-700 border-emerald-100', dot: 'bg-emerald-500', icon: CheckCircle2 },
  Declined:  { color: 'bg-red-50 text-red-600 border-red-100',          dot: 'bg-red-500',     icon: AlertTriangle },
};

const priorityConfig = {
  Routine:   'bg-gray-100 text-gray-600 border-gray-200',
  Urgent:    'bg-orange-50 text-orange-700 border-orange-100',
  Emergency: 'bg-red-50 text-red-600 border-red-100',
};

export default function ReferralStatusCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-fade-in-up delay-500" style={{ opacity: 0 }}>
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center shadow-sm">
              <GitBranch className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-gray-900">Referral Status</h3>
              <p className="text-[13px] text-gray-400 mt-0.5">{referralRecords.length} referrals generated</p>
            </div>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 text-[12px] font-semibold text-violet-700 bg-violet-50 rounded-xl border border-violet-100 hover:bg-violet-100 transition-colors">
            <FileText className="w-3.5 h-3.5" />
            New Referral
          </button>
        </div>
      </div>

      <div className="divide-y divide-gray-50">
        {referralRecords.map((ref) => {
          const sc = statusConfig[ref.status];
          const StatusIcon = sc.icon;

          return (
            <div key={ref.id} className="px-6 py-5 hover:bg-gray-50/30 transition-colors">
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg border ${sc.color}`}>
                    <StatusIcon className="w-3 h-3" />
                    {ref.status}
                  </span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${priorityConfig[ref.priority]}`}>
                    {ref.priority}
                  </span>
                </div>
                <span className="text-[12px] text-gray-400 flex-shrink-0">
                  {new Date(ref.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>

              {/* Referral details */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                  <span className="text-[14px] font-semibold text-gray-900">{ref.referredTo}</span>
                </div>

                <div className="flex items-center gap-4 flex-wrap">
                  <span className="flex items-center gap-1.5 text-[12px] text-gray-500">
                    <User className="w-3 h-3" />
                    {ref.specialist}
                  </span>
                  <span className="flex items-center gap-1.5 text-[12px] text-gray-500">
                    <Building2 className="w-3 h-3" />
                    {ref.facility}
                  </span>
                </div>

                <p className="text-[13px] text-gray-500 leading-relaxed">{ref.reason}</p>

                {ref.notes && (
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <p className="text-[12px] text-gray-500 leading-relaxed">{ref.notes}</p>
                  </div>
                )}

                {ref.responseDate && (
                  <div className="flex items-center gap-2 text-[12px]">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    <span className="text-emerald-700 font-medium">
                      Responded on {new Date(ref.responseDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                )}

                {ref.status === 'Pending' && (
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 text-[12px] font-semibold text-white bg-gradient-to-r from-violet-500 to-violet-600 rounded-xl hover:from-violet-600 hover:to-violet-700 transition-all shadow-sm hover:shadow-md">
                      Follow Up
                    </button>
                    <button className="px-4 py-2 text-[12px] font-semibold text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
