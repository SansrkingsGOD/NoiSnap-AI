import { Ruler, TrendingUp, TrendingDown, AlertTriangle, Activity, BarChart3 } from 'lucide-react';
import { aiAnalysisData } from '../../data/aiAnalysisData';

export default function ProgressionMetrics() {
  const data = aiAnalysisData;
  const measurements = data.measurements;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-sm">
            <Ruler className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-[16px] font-bold text-gray-900">Progression Analysis</h3>
            <p className="text-[12px] text-gray-400 mt-0.5">{data.progression.daysBetween} days • AI measurements</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-5">
        {/* Measurement cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {measurements.map((m) => {
            const isWorsening = m.trend === 'worsening';
            return (
              <div key={m.label} className={`p-4 rounded-2xl border transition-all hover:shadow-sm ${isWorsening ? 'bg-red-50/40 border-red-100/60 hover:border-red-200' : 'bg-emerald-50/40 border-emerald-100/60'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">{m.label}</span>
                  {isWorsening ? (
                    <TrendingUp className="w-4 h-4 text-red-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-emerald-500" />
                  )}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-[11px] text-gray-400 line-through">{m.previous}</span>
                  <span className="text-[18px] font-extrabold text-gray-900">{m.current}</span>
                  <span className={`text-[12px] font-bold px-2 py-0.5 rounded-md ${isWorsening ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {m.change}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Segmentation */}
        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
          <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
            <BarChart3 className="w-3.5 h-3.5" />
            Wound Bed Composition (Current)
          </p>
          <div className="space-y-2.5">
            {data.segmentation.woundBedTissue.map((t) => (
              <div key={t.type} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: t.color }} />
                <span className="text-[13px] text-gray-700 flex-1">{t.type}</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-white rounded-full overflow-hidden border border-gray-100">
                    <div className="h-full rounded-full" style={{ width: `${t.percent}%`, background: t.color }} />
                  </div>
                  <span className="text-[12px] font-bold text-gray-700 w-8 text-right">{t.percent}%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-gray-200/50">
            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Peri-wound findings</p>
            <ul className="space-y-1">
              {data.segmentation.periWoundFindings.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-[12px] text-gray-600 leading-relaxed">
                  <span className="w-1 h-1 rounded-full bg-gray-400 mt-2 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Growth rate alert */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-red-50 to-orange-50 border border-red-100/80 flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-4 h-4 text-red-600" />
          </div>
          <div>
            <p className="text-[13px] font-bold text-red-800">Critical Growth Rate</p>
            <p className="text-[12px] text-red-700/80 leading-relaxed mt-1">
              Daily growth of <strong>{data.progression.dailyGrowthRate} cm²/day</strong> is 65% above critical threshold (0.08 cm²/day).
              Wound doubling time: ~11 days without intervention.
            </p>
            <div className="mt-2 flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-red-500" />
              <span className="text-[11px] font-semibold text-red-700">
                {data.progression.areaChange.percent}% area increase in {data.progression.daysBetween} days
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
