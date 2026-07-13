import { CalendarCheck, ChevronDown, ChevronUp, User, Stethoscope } from 'lucide-react';
import { visitRecords } from '../../data/patientDetailData';
import { useState } from 'react';

const riskColors = {
  Low:      'bg-emerald-50 text-emerald-700 border-emerald-100',
  Moderate: 'bg-amber-50 text-amber-700 border-amber-100',
  High:     'bg-orange-50 text-orange-700 border-orange-100',
  Critical: 'bg-red-50 text-red-600 border-red-100',
};

const riskDots = {
  Low:      'bg-emerald-500',
  Moderate: 'bg-amber-500',
  High:     'bg-orange-500',
  Critical: 'bg-red-500',
};

export default function VisitHistory() {
  const [expanded, setExpanded] = useState<string | null>(visitRecords[0].id);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-fade-in-up delay-400" style={{ opacity: 0 }}>
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center shadow-sm">
              <CalendarCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-gray-900">Previous Follow-up Visits</h3>
              <p className="text-[13px] text-gray-400 mt-0.5">{visitRecords.length} visits recorded</p>
            </div>
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-50">
        {visitRecords.map((visit) => {
          const isOpen = expanded === visit.id;
          return (
            <div key={visit.id} className="group">
              <button
                onClick={() => setExpanded(isOpen ? null : visit.id)}
                className="flex items-center gap-4 w-full px-6 py-4 text-left hover:bg-gray-50/50 transition-colors"
              >
                {/* Date */}
                <div className="flex-shrink-0 w-14 text-center">
                  <p className="text-[20px] font-extrabold text-gray-900 leading-none">
                    {new Date(visit.date).getDate()}
                  </p>
                  <p className="text-[11px] text-gray-400 font-medium mt-0.5">
                    {new Date(visit.date).toLocaleDateString('en-IN', { month: 'short' }).toUpperCase()}
                  </p>
                </div>

                {/* Dot */}
                <div className={`w-3 h-3 rounded-full ${riskDots[visit.riskLevel]} flex-shrink-0 ring-4 ring-white`} />

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[14px] font-semibold text-gray-900">{visit.type}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${riskColors[visit.riskLevel]}`}>
                      {visit.riskLevel} • {visit.riskScore}
                    </span>
                  </div>
                  <p className="text-[12px] text-gray-400 mt-0.5 truncate">
                    {visit.findings[0]}
                  </p>
                </div>

                {/* Toggle */}
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-6 pb-5 animate-fade-in">
                  <div className="ml-[72px] space-y-4">
                    {/* Vitals */}
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-100">
                        <Stethoscope className="w-3 h-3 text-gray-400" />
                        <span className="text-[12px] font-medium text-gray-600">BP: {visit.vitals.bp}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-100">
                        <span className="text-[12px]">🩸</span>
                        <span className="text-[12px] font-medium text-gray-600">Sugar: {visit.vitals.sugar}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-100">
                        <span className="text-[12px]">🌡️</span>
                        <span className="text-[12px] font-medium text-gray-600">Temp: {visit.vitals.temp}</span>
                      </div>
                    </div>

                    {/* Findings */}
                    <div>
                      <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Findings</p>
                      <div className="flex flex-wrap gap-1.5">
                        {visit.findings.map((f, i) => (
                          <span key={i} className="text-[12px] font-medium text-gray-600 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="p-3 rounded-xl bg-medical-50/30 border border-medical-100/40">
                      <p className="text-[13px] text-gray-600 leading-relaxed">{visit.notes}</p>
                    </div>

                    {/* Worker */}
                    <div className="flex items-center gap-2 text-[12px] text-gray-400">
                      <User className="w-3 h-3" />
                      <span>Screened by {visit.ashaWorker}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
