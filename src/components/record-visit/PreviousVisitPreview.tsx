import { Clock, TrendingDown, Eye, ArrowRight, MapPin } from 'lucide-react';
import { patientProfile, visitRecords } from '../../data/patientDetailData';

export default function PreviousVisitPreview() {
  const lastVisit = visitRecords[0];
  const riskColor =
    lastVisit.riskLevel === 'Critical' ? 'from-red-400 to-red-500' :
    lastVisit.riskLevel === 'High' ? 'from-orange-400 to-orange-500' :
    lastVisit.riskLevel === 'Moderate' ? 'from-amber-400 to-amber-500' : 'from-emerald-400 to-emerald-500';

  const previousRisk = visitRecords[1]?.riskScore || 0;
  const diff = lastVisit.riskScore - previousRisk;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center shadow-sm">
            <Clock className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-[15px] font-bold text-gray-900">Previous Visit</h3>
            <p className="text-[12px] text-gray-400 mt-0.5">AI will compare for changes</p>
          </div>
          <span className="ml-auto text-[11px] font-medium text-gray-400">
            {new Date(lastVisit.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </span>
        </div>
      </div>

      <div className="p-6">
        {/* Patient mini profile */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-medical-100 to-medical-200 flex items-center justify-center text-[13px] font-bold text-medical-700">
            {patientProfile.avatar}
          </div>
          <div>
            <p className="text-[14px] font-semibold text-gray-900">{patientProfile.name}</p>
            <p className="text-[12px] text-gray-400 flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {patientProfile.village} • {lastVisit.type}
            </p>
          </div>
          <div className="ml-auto text-right">
            <div className={`inline-flex px-2.5 py-1 rounded-lg bg-gradient-to-r ${riskColor} text-white text-[11px] font-bold shadow-sm`}>
              {lastVisit.riskScore}/100
            </div>
          </div>
        </div>

        {/* Previous wound thumbnail — CSS mock */}
        <div className="relative rounded-2xl overflow-hidden bg-[#faf6f1] aspect-[4/3] border border-gray-100 mb-4 group">
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at 55% 50%, rgba(249,115,22,0.18) 0%, transparent 50%),
                linear-gradient(135deg, #f0e6d8 0%, #e8d5c4 40%, #dcc8b5 100%)
              `,
            }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[64px] h-[52px] rounded-full border-2 border-orange-300 border-dashed bg-orange-200/20" />

          <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-black/40 backdrop-blur-md text-white text-[11px] font-medium">
            {lastVisit.date} • Right plantar
          </div>

          <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-white/80 backdrop-blur-sm text-[11px] font-semibold text-gray-700 border border-white/50">
            {lastVisit.riskLevel}
          </div>
        </div>

        {/* Findings */}
        <div className="space-y-3 mb-5">
          <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">Last findings</p>
          <div className="space-y-2">
            {lastVisit.findings.slice(0, 3).map((f, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" />
                <span className="text-[13px] text-gray-600 leading-snug">{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Change indicator */}
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
            <TrendingDown className="w-4 h-4 text-amber-700 rotate-180" />
          </div>
          <div className="flex-1">
            <p className="text-[12px] font-semibold text-amber-800">Worsening trend</p>
            <p className="text-[11px] text-amber-700/70">
              Risk increased by +{diff} points since {new Date(visitRecords[1]?.date || '').toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
            </p>
          </div>
        </div>

        <button className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 text-[13px] font-semibold text-violet-700 bg-violet-50 rounded-xl border border-violet-100 hover:bg-violet-100 transition-colors">
          <Eye className="w-4 h-4" />
          View Full History
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
