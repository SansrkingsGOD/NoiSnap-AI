import {
  Phone,
  MapPin,
  Calendar,
  Heart,
  Droplets,
  User,
  Shield,
  Clock,
  AlertTriangle,
  TrendingUp,
  ChevronRight,
} from 'lucide-react';
import { patientProfile } from '../../data/patientDetailData';

const riskConfig = {
  Low:      { bg: 'bg-emerald-500', ring: 'ring-emerald-200', text: 'text-emerald-700', pill: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
  Moderate: { bg: 'bg-amber-500',   ring: 'ring-amber-200',   text: 'text-amber-700',   pill: 'bg-amber-50 text-amber-700 border-amber-100'     },
  High:     { bg: 'bg-orange-500',   ring: 'ring-orange-200',  text: 'text-orange-700',  pill: 'bg-orange-50 text-orange-700 border-orange-100'   },
  Critical: { bg: 'bg-red-500',      ring: 'ring-red-200',     text: 'text-red-600',     pill: 'bg-red-50 text-red-600 border-red-100'            },
};

export default function PatientProfileCard() {
  const p = patientProfile;
  const rc = riskConfig[p.riskLevel];

  const riskScoreColor =
    p.riskScore >= 80 ? 'text-red-600' :
    p.riskScore >= 50 ? 'text-orange-600' :
    p.riskScore >= 30 ? 'text-amber-600' : 'text-emerald-600';

  const riskBarColor =
    p.riskScore >= 80 ? 'from-red-400 to-red-500' :
    p.riskScore >= 50 ? 'from-orange-400 to-orange-500' :
    p.riskScore >= 30 ? 'from-amber-400 to-amber-500' : 'from-emerald-400 to-emerald-500';

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-fade-in-up">
      {/* Top strip with risk indicator */}
      <div className={`h-1.5 bg-gradient-to-r ${riskBarColor}`} />

      <div className="p-6 lg:p-8">
        {/* Profile row */}
        <div className="flex flex-col sm:flex-row gap-6">
          {/* Avatar + basic info */}
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div className="relative flex-shrink-0">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-medical-200 to-medical-300 flex items-center justify-center text-[22px] font-bold text-medical-800 shadow-md">
                {p.avatar}
              </div>
              <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full ${rc.bg} ring-[3px] ring-white flex items-center justify-center`}>
                {(p.riskLevel as string) === 'Critical' && <AlertTriangle className="w-3 h-3 text-white" />}
                {(p.riskLevel as string) === 'High' && <TrendingUp className="w-3 h-3 text-white" />}
                {(p.riskLevel as string) === 'Moderate' && <Shield className="w-3 h-3 text-white" />}
                {(p.riskLevel as string) === 'Low' && <Heart className="w-3 h-3 text-white" />}
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-[22px] lg:text-[26px] font-extrabold text-gray-900 tracking-tight">{p.name}</h1>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border ${rc.pill}`}>
                  {p.riskLevel} Risk
                </span>
                {p.followUpStatus === 'Overdue' && (
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border bg-red-50 text-red-600 border-red-100 animate-pulse">
                    Follow-up Overdue
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                <span className="text-[14px] text-gray-500 font-medium">{p.id}</span>
                <span className="text-gray-300">•</span>
                <span className="text-[14px] text-gray-500">{p.age}y, {p.gender === 'F' ? 'Female' : 'Male'}</span>
                <span className="text-gray-300">•</span>
                <span className="text-[14px] text-gray-500">{p.bloodGroup}</span>
              </div>
              <div className="flex items-center gap-4 mt-2 flex-wrap">
                <span className="flex items-center gap-1.5 text-[13px] text-gray-400">
                  <MapPin className="w-3.5 h-3.5" />
                  {p.village}, {p.district}
                </span>
                <span className="flex items-center gap-1.5 text-[13px] text-gray-400">
                  <Phone className="w-3.5 h-3.5" />
                  {p.phone}
                </span>
              </div>
            </div>
          </div>

          {/* Risk Score Gauge */}
          <div className="flex-shrink-0">
            <div className="w-[120px] h-[120px] relative">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                <circle
                  cx="60" cy="60" r="50" fill="none"
                  stroke={p.riskScore >= 80 ? '#ef4444' : p.riskScore >= 50 ? '#f97316' : p.riskScore >= 30 ? '#f59e0b' : '#10b981'}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${(p.riskScore / 100) * (2 * Math.PI * 50)} ${2 * Math.PI * 50}`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-[28px] font-extrabold leading-none ${riskScoreColor}`}>{p.riskScore}</span>
                <span className="text-[11px] text-gray-400 font-medium mt-0.5">Risk Score</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-gray-100">
          <div className="p-3 rounded-xl bg-gray-50">
            <div className="flex items-center gap-1.5 mb-1">
              <Droplets className="w-3.5 h-3.5 text-red-500" />
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">HbA1c</span>
            </div>
            <p className={`text-[20px] font-extrabold ${p.hba1c >= 9 ? 'text-red-600' : p.hba1c >= 7.5 ? 'text-amber-600' : 'text-emerald-600'}`}>{p.hba1c}%</p>
          </div>
          <div className="p-3 rounded-xl bg-gray-50">
            <div className="flex items-center gap-1.5 mb-1">
              <Calendar className="w-3.5 h-3.5 text-medical-600" />
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Diabetes</span>
            </div>
            <p className="text-[20px] font-extrabold text-gray-900">{p.yearsWithDiabetes}y</p>
          </div>
          <div className="p-3 rounded-xl bg-gray-50">
            <div className="flex items-center gap-1.5 mb-1">
              <Clock className="w-3.5 h-3.5 text-violet-600" />
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Visits</span>
            </div>
            <p className="text-[20px] font-extrabold text-gray-900">{p.totalVisits}</p>
          </div>
          <div className="p-3 rounded-xl bg-gray-50">
            <div className="flex items-center gap-1.5 mb-1">
              <User className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">ASHA</span>
            </div>
            <p className="text-[14px] font-bold text-gray-900 truncate">{p.ashaWorker}</p>
          </div>
        </div>

        {/* Risk trend sparkline */}
        <div className="mt-5 pt-5 border-t border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[13px] font-semibold text-gray-700">Risk Score Trend</span>
            <button className="flex items-center gap-1 text-[12px] font-semibold text-medical-600 hover:text-medical-700 transition-colors">
              Full History <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="flex items-end gap-1 h-[48px]">
            {p.riskHistory.map((point, i) => {
              const height = (point.score / 100) * 48;
              const barColor =
                point.score >= 80 ? 'from-red-400 to-red-500' :
                point.score >= 50 ? 'from-orange-400 to-orange-500' :
                point.score >= 30 ? 'from-amber-400 to-amber-500' : 'from-emerald-400 to-emerald-500';
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[10px] font-bold text-gray-500">{point.score}</span>
                  <div
                    className={`w-full max-w-[28px] rounded-md bg-gradient-to-t ${barColor} transition-all duration-700`}
                    style={{ height: `${height}px` }}
                  />
                  <span className="text-[9px] text-gray-400 font-medium">{point.date.split('-')[1]}/{point.date.split('-')[0].slice(2)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
