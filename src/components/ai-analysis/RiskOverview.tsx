import { ShieldAlert, Brain, TrendingUp, AlertTriangle, Zap, Activity } from 'lucide-react';
import { aiAnalysisData } from '../../data/aiAnalysisData';

export default function RiskOverview() {
  const d = aiAnalysisData.riskAssessment;
  const progression = aiAnalysisData.progression;

  const riskColor = d.overallLevel === 'Critical' ? '#ef4444' : d.overallLevel === 'High' ? '#f97316' : '#f59e0b';
  const riskBg = d.overallLevel === 'Critical' ? 'from-red-500 to-red-600' : 'from-orange-500 to-orange-600';

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${riskBg} flex items-center justify-center shadow-md`}>
            <ShieldAlert className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-[16px] font-bold text-gray-900">Risk Assessment</h3>
            <p className="text-[12px] text-gray-400 mt-0.5">{d.iwgdfCategory}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Big gauge */}
        <div className="flex items-center gap-6 mb-6">
          <div className="relative w-[124px] h-[124px] flex-shrink-0">
            <svg viewBox="0 0 124 124" className="w-full h-full -rotate-90">
              <circle cx="62" cy="62" r="52" fill="none" stroke="#f1f5f9" strokeWidth="12" />
              <circle
                cx="62" cy="62" r="52" fill="none"
                stroke={riskColor}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${(d.overallScore / 100) * (2 * Math.PI * 52)} ${2 * Math.PI * 52}`}
                className="transition-all duration-1000"
                style={{ filter: 'drop-shadow(0 2px 6px rgba(239,68,68,0.3))' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[32px] font-extrabold leading-none" style={{ color: riskColor }}>{d.overallScore}</span>
              <span className="text-[11px] font-semibold text-gray-400 mt-1 tracking-wider uppercase">{d.overallLevel}</span>
            </div>
            {/* Pulse ring */}
            {d.overallLevel === 'Critical' && (
              <div className="absolute inset-0 rounded-full border-2 border-red-200 animate-ping opacity-30" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1.5 rounded-xl bg-red-50 border border-red-100 text-[13px] font-bold text-red-700 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                {d.overallLevel} Risk
              </span>
              <span className="text-[12px] font-medium text-gray-400">
                Grade 2 → Grade 2 (worsening)
              </span>
            </div>
            <p className="text-[13px] text-gray-600 leading-relaxed">
              Wound shows accelerating deterioration. Growth rate of <strong className="text-red-600">{progression.dailyGrowthRate} cm²/day</strong> exceeds critical threshold.
            </p>
            <div className="mt-3 p-2.5 rounded-xl bg-red-50 border border-red-100">
              <p className="text-[11px] font-semibold text-red-800 flex items-start gap-1.5">
                <Zap className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                {progression.projectedWorsening}
              </p>
            </div>
          </div>
        </div>

        {/* Confidence */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-medical-50 to-emerald-50/30 border border-medical-100/50 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-medical-600" />
              <span className="text-[13px] font-semibold text-gray-900">AI Confidence</span>
            </div>
            <span className="text-[18px] font-extrabold text-medical-700">{d.confidence}%</span>
          </div>
          <div className="h-2.5 bg-white rounded-full overflow-hidden shadow-inner mb-3">
            <div
              className="h-full bg-gradient-to-r from-medical-500 to-emerald-500 rounded-full"
              style={{ width: `${d.confidence}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-gray-500">
            <span>Model: {aiAnalysisData.modelVersion}</span>
            <span className="flex items-center gap-1">
              <Activity className="w-3 h-3" />
              {aiAnalysisData.processingTimeMs}ms
            </span>
          </div>
        </div>

        {/* Risk breakdown */}
        <div className="space-y-3 mb-6">
          <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
            <TrendingUp className="w-3.5 h-3.5" />
            Risk Factor Breakdown
          </p>
          {d.breakdown.map((item) => (
            <div key={item.factor} className="group">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[13px] font-medium text-gray-700">{item.factor}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-gray-400">{item.weight}% weight</span>
                  <span className={`text-[12px] font-bold px-2 py-0.5 rounded-md ${
                    item.score >= 80 ? 'bg-red-50 text-red-700' :
                    item.score >= 60 ? 'bg-orange-50 text-orange-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {item.score}
                  </span>
                </div>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    item.score >= 80 ? 'bg-gradient-to-r from-red-400 to-red-500' :
                    item.score >= 60 ? 'bg-gradient-to-r from-orange-400 to-orange-500' : 'bg-gradient-to-r from-amber-400 to-amber-500'
                  }`}
                  style={{ width: `${item.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Trend sparkline */}
        <div className="pt-4 border-t border-gray-100">
          <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-3">Risk Trend (6 months)</p>
          <div className="flex items-end gap-1 h-[56px]">
            {d.trend.map((point, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className={`text-[10px] font-bold ${i === d.trend.length - 1 ? 'text-red-600' : 'text-gray-500'}`}>
                  {point.score}
                </span>
                <div
                  className={`w-full max-w-[28px] rounded-md transition-all duration-700 ${
                    point.score >= 80 ? 'bg-gradient-to-t from-red-400 to-red-500' :
                    point.score >= 50 ? 'bg-gradient-to-t from-orange-400 to-orange-500' :
                    'bg-gradient-to-t from-amber-400 to-amber-500'
                  } ${i === d.trend.length - 1 ? 'ring-2 ring-red-200 ring-offset-1' : ''}`}
                  style={{ height: `${(point.score / 100) * 56}px` }}
                />
                <span className="text-[8px] text-gray-400 font-medium truncate w-full text-center">
                  {point.date.includes('-') ? point.date.split('-')[0].slice(2) + '/' + point.date.split('-')[1] : point.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
