import { useState } from 'react';
import { Stethoscope, Plus, X } from 'lucide-react';

interface SymptomsCardProps {
  value: string;
  onChange: (v: string) => void;
}

const quickChips = [
  'Increased pain',
  'Swelling',
  'Redness around wound',
  'Foul odor / discharge',
  'Fever',
  'Numbness / tingling',
  'Difficulty walking',
  'Wound not healing',
  'Bleeding',
  'Itching',
  'Dry cracked skin',
  'Callus formation',
];

export default function SymptomsCard({ value, onChange }: SymptomsCardProps) {
  const [selectedChips, setSelectedChips] = useState<string[]>(['Increased pain', 'Swelling']);
  const [vitals, setVitals] = useState({ bp: '', sugar: '', temp: '', weight: '' });
  const [showVitals, setShowVitals] = useState(false);

  const toggleChip = (chip: string) => {
    setSelectedChips((prev) => {
      const isSelected = prev.includes(chip);
      let next: string[];
      if (isSelected) {
        next = prev.filter((c) => c !== chip);
        // Remove from textarea if present
        const newValue = value.replace(new RegExp(`[•\\-]?\\s*${chip.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\n,]?`, 'gi'), '').trim();
        onChange(newValue);
      } else {
        next = [...prev, chip];
        const prefix = value ? (value.endsWith('\n') || value === '' ? '' : '\n') : '';
        onChange(value ? `${value}${prefix}• ${chip}` : `• ${chip}`);
      }
      return next;
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-sm">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-gray-900">Symptoms & Clinical Notes</h3>
              <p className="text-[13px] text-gray-400 mt-0.5">Patient's current condition</p>
            </div>
          </div>
          <span className="hidden sm:inline-flex text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">
            Required
          </span>
        </div>
      </div>

      <div className="p-6 space-y-5">
        {/* Quick chips */}
        <div>
          <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-3">Quick add symptoms</p>
          <div className="flex flex-wrap gap-2">
            {quickChips.map((chip) => {
              const selected = selectedChips.includes(chip);
              return (
                <button
                  key={chip}
                  onClick={() => toggleChip(chip)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-medium border transition-all ${
                    selected
                      ? 'bg-medical-50 text-medical-700 border-medical-200 shadow-sm'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100 hover:border-gray-300'
                  }`}
                >
                  {selected ? <X className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                  {chip}
                </button>
              );
            })}
          </div>
        </div>

        {/* Text area */}
        <div>
          <div className="relative">
            <textarea
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Describe patient's current symptoms, pain level (0-10), wound appearance, discharge color/amount, odor, fever, and any other relevant observations...

Example:
• Increased pain at wound site, rating 7/10
• Swelling extending 2cm beyond wound margins
• Yellowish discharge, moderate amount
• Patient reports fever 100.4°F last night"
              className="w-full min-h-[160px] px-4 py-4 text-[14px] leading-relaxed bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:border-medical-300 focus:ring-4 focus:ring-medical-50 outline-none transition-all placeholder:text-gray-400 resize-none"
            />
            <div className="absolute bottom-3 right-3 text-[11px] text-gray-400">
              {value.length} chars
            </div>
          </div>
        </div>

        {/* Vitals toggle */}
        <div>
          <button
            onClick={() => setShowVitals(!showVitals)}
            className="flex items-center gap-2 text-[13px] font-semibold text-medical-600 hover:text-medical-700 transition-colors"
          >
            <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${showVitals ? 'bg-medical-600 border-medical-600' : 'border-gray-300'}`}>
              {showVitals && <span className="text-white text-[10px]">✓</span>}
            </div>
            Add vital signs & measurements
          </button>

          {showVitals && (
            <div className="mt-4 grid grid-cols-2 gap-3 animate-fade-in">
              <div>
                <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Blood Pressure</label>
                <input
                  value={vitals.bp}
                  onChange={(e) => setVitals({ ...vitals, bp: e.target.value })}
                  placeholder="e.g. 142/88"
                  className="mt-1.5 w-full px-3 py-2.5 text-[13px] bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-medical-300 focus:ring-2 focus:ring-medical-100 outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Blood Sugar</label>
                <input
                  value={vitals.sugar}
                  onChange={(e) => setVitals({ ...vitals, sugar: e.target.value })}
                  placeholder="e.g. 212 mg/dL"
                  className="mt-1.5 w-full px-3 py-2.5 text-[13px] bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-medical-300 focus:ring-2 focus:ring-medical-100 outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Temperature</label>
                <input
                  value={vitals.temp}
                  onChange={(e) => setVitals({ ...vitals, temp: e.target.value })}
                  placeholder="e.g. 37.2°C"
                  className="mt-1.5 w-full px-3 py-2.5 text-[13px] bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-medical-300 focus:ring-2 focus:ring-medical-100 outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Weight</label>
                <input
                  value={vitals.weight}
                  onChange={(e) => setVitals({ ...vitals, weight: e.target.value })}
                  placeholder="e.g. 78 kg"
                  className="mt-1.5 w-full px-3 py-2.5 text-[13px] bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-medical-300 focus:ring-2 focus:ring-medical-100 outline-none transition-all"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
