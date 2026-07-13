import { FileText, ChevronDown, ChevronRight } from 'lucide-react';
import { medicalHistory } from '../../data/patientDetailData';
import { useState } from 'react';

const statusDot = {
  normal:  'bg-emerald-500',
  warning: 'bg-amber-500',
  critical: 'bg-red-500',
};

const categoryIcons: Record<string, string> = {
  'Diabetes Profile': '🩸',
  'Current Medications': '💊',
  'Comorbidities': '⚠️',
  'Foot-Specific History': '🦶',
  'Vitals (Last Visit)': '❤️',
};

export default function MedicalHistoryCard() {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(medicalHistory.map((s) => s.category))
  );

  const toggleSection = (cat: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-fade-in-up delay-300" style={{ opacity: 0 }}>
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center shadow-sm">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-[17px] font-bold text-gray-900">Medical History</h3>
            <p className="text-[13px] text-gray-400 mt-0.5">Complete clinical profile</p>
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-50">
        {medicalHistory.map((section) => {
          const isOpen = expandedSections.has(section.category);
          return (
            <div key={section.category}>
              <button
                onClick={() => toggleSection(section.category)}
                className="flex items-center justify-between w-full px-6 py-4 hover:bg-gray-50/50 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[16px]">{categoryIcons[section.category] || '📋'}</span>
                  <span className="text-[14px] font-semibold text-gray-900">{section.category}</span>
                  <span className="text-[11px] font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">
                    {section.items.length}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                )}
              </button>

              {isOpen && (
                <div className="px-6 pb-4 animate-fade-in">
                  <div className="space-y-1">
                    {section.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start justify-between gap-4 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          {item.status && (
                            <div className={`w-2 h-2 rounded-full ${statusDot[item.status]} mt-1.5 flex-shrink-0`} />
                          )}
                          {!item.status && (
                            <div className="w-2 h-2 rounded-full bg-gray-300 mt-1.5 flex-shrink-0" />
                          )}
                          <span className="text-[13px] text-gray-500 font-medium">{item.label}</span>
                        </div>
                        <span className={`text-[13px] font-semibold text-right flex-shrink-0 max-w-[55%] ${
                          item.status === 'critical' ? 'text-red-600' :
                          item.status === 'warning' ? 'text-amber-700' :
                          item.status === 'normal' ? 'text-emerald-600' : 'text-gray-900'
                        }`}>
                          {item.value}
                        </span>
                      </div>
                    ))}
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
