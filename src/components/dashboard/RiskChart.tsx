import { riskDistribution, weeklyScreenings, monthlyTrend } from '../../data/mockData';
import { useState } from 'react';

type ChartTab = 'distribution' | 'weekly' | 'trend';

export default function RiskChart() {
  const [activeTab, setActiveTab] = useState<ChartTab>('distribution');

  const { low, moderate, high, critical, total } = riskDistribution;

  const distributionData = [
    { label: 'Low Risk', count: low, pct: Math.round((low / total) * 100), color: 'bg-emerald-500', barColor: 'from-emerald-400 to-emerald-500', textColor: 'text-emerald-600', bgColor: 'bg-emerald-50' },
    { label: 'Moderate', count: moderate, pct: Math.round((moderate / total) * 100), color: 'bg-amber-500', barColor: 'from-amber-400 to-amber-500', textColor: 'text-amber-600', bgColor: 'bg-amber-50' },
    { label: 'High Risk', count: high, pct: Math.round((high / total) * 100), color: 'bg-orange-500', barColor: 'from-orange-400 to-orange-500', textColor: 'text-orange-600', bgColor: 'bg-orange-50' },
    { label: 'Critical', count: critical, pct: Math.round((critical / total) * 100), color: 'bg-red-500', barColor: 'from-red-400 to-red-500', textColor: 'text-red-600', bgColor: 'bg-red-50' },
  ];

  // Donut chart data
  const donutSegments = [
    { pct: (low / total) * 100, color: '#10b981', offset: 0 },
    { pct: (moderate / total) * 100, color: '#f59e0b', offset: (low / total) * 100 },
    { pct: (high / total) * 100, color: '#f97316', offset: ((low + moderate) / total) * 100 },
    { pct: (critical / total) * 100, color: '#ef4444', offset: ((low + moderate + high) / total) * 100 },
  ];

  const maxWeekly = Math.max(...weeklyScreenings.map((d) => d.count));
  const maxTrend = Math.max(...monthlyTrend.map((d) => d.screenings));

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-[17px] font-bold text-gray-900">AI Risk Distribution</h3>
            <p className="text-[13px] text-gray-400 mt-0.5">{total} total patients analyzed</p>
          </div>
          <div className="flex items-center bg-gray-50 p-1 rounded-xl">
            {[
              { id: 'distribution' as ChartTab, label: 'Risk' },
              { id: 'weekly' as ChartTab, label: 'Weekly' },
              { id: 'trend' as ChartTab, label: 'Trend' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-[12px] font-semibold rounded-lg transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6">
        {activeTab === 'distribution' && (
          <div className="flex flex-col sm:flex-row items-center gap-8">
            {/* Donut chart */}
            <div className="relative w-[180px] h-[180px] flex-shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                {donutSegments.map((seg, i) => {
                  const circumference = Math.PI * 70; // r=35, diameter = 70
                  const dashLength = (seg.pct / 100) * circumference;
                  const dashOffset = -((seg.offset / 100) * circumference);
                  return (
                    <circle
                      key={i}
                      cx="50"
                      cy="50"
                      r="35"
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="10"
                      strokeDasharray={`${dashLength} ${circumference - dashLength}`}
                      strokeDashoffset={dashOffset}
                      strokeLinecap="round"
                      className="transition-all duration-700"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-[28px] font-extrabold text-gray-900 leading-none">{total}</p>
                <p className="text-[11px] text-gray-400 font-medium mt-0.5">Patients</p>
              </div>
            </div>

            {/* Legend + bars */}
            <div className="flex-1 w-full space-y-3">
              {distributionData.map((item) => (
                <div key={item.label} className="group">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                      <span className="text-[13px] font-medium text-gray-700">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-bold text-gray-900">{item.count}</span>
                      <span className={`text-[11px] font-semibold ${item.textColor} ${item.bgColor} px-2 py-0.5 rounded-md`}>
                        {item.pct}%
                      </span>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${item.barColor} transition-all duration-700 group-hover:brightness-110`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'weekly' && (
          <div>
            <div className="flex items-end justify-between gap-2 h-[200px] px-2">
              {weeklyScreenings.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-[12px] font-bold text-gray-900">{d.count}</span>
                  <div className="w-full flex justify-center">
                    <div
                      className="w-8 sm:w-10 rounded-xl bg-gradient-to-t from-medical-500 to-medical-400 hover:from-medical-600 hover:to-medical-500 transition-all duration-300 cursor-pointer"
                      style={{ height: `${(d.count / maxWeekly) * 140}px` }}
                    />
                  </div>
                  <span className="text-[12px] font-medium text-gray-400">{d.day}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
              <p className="text-[13px] text-gray-400">This Week's Screenings</p>
              <p className="text-[14px] font-bold text-gray-900">
                {weeklyScreenings.reduce((s, d) => s + d.count, 0)} total
              </p>
            </div>
          </div>
        )}

        {activeTab === 'trend' && (
          <div>
            {/* Simple line-like bar chart */}
            <div className="space-y-3">
              {monthlyTrend.map((d) => (
                <div key={d.month} className="group">
                  <div className="flex items-center gap-3">
                    <span className="text-[13px] font-medium text-gray-500 w-8">{d.month}</span>
                    <div className="flex-1 flex items-center gap-2">
                      <div className="flex-1 h-5 bg-gray-50 rounded-lg overflow-hidden relative">
                        <div
                          className="absolute inset-y-0 left-0 rounded-lg bg-gradient-to-r from-medical-400 to-medical-500 transition-all duration-700 group-hover:brightness-110"
                          style={{ width: `${(d.screenings / maxTrend) * 100}%` }}
                        />
                        <div
                          className="absolute inset-y-0 left-0 rounded-lg bg-gradient-to-r from-emerald-400 to-emerald-500 opacity-80 transition-all duration-700"
                          style={{ width: `${(d.referrals / maxTrend) * 100}%` }}
                        />
                      </div>
                      <span className="text-[12px] font-bold text-gray-900 w-8 text-right">{d.screenings}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-gradient-to-r from-medical-400 to-medical-500" />
                <span className="text-[12px] text-gray-500 font-medium">Screenings</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-gradient-to-r from-emerald-400 to-emerald-500" />
                <span className="text-[12px] text-gray-500 font-medium">Referrals</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
