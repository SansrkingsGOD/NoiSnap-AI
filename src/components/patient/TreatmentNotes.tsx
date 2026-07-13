import { Pill, CheckCircle2, AlertCircle } from 'lucide-react';
import { treatmentNotes } from '../../data/patientDetailData';
import { useState } from 'react';

const roleColors: Record<string, string> = {
  'ASHA Worker': 'bg-emerald-50 text-emerald-700 border-emerald-100',
  'PHC Medical Officer': 'bg-violet-50 text-violet-700 border-violet-100',
};

export default function TreatmentNotesCard() {
  const [expanded, setExpanded] = useState<string | null>(treatmentNotes[0].id);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-fade-in-up delay-500" style={{ opacity: 0 }}>
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-sm">
            <Pill className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-[17px] font-bold text-gray-900">Treatment Notes</h3>
            <p className="text-[13px] text-gray-400 mt-0.5">{treatmentNotes.length} documented entries</p>
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-50">
        {treatmentNotes.map((note) => {
          const isOpen = expanded === note.id;
          return (
            <div key={note.id} className="group">
              <button
                onClick={() => setExpanded(isOpen ? null : note.id)}
                className="flex items-start gap-4 w-full px-6 py-4 text-left hover:bg-gray-50/50 transition-colors"
              >
                {/* Date */}
                <div className="flex-shrink-0 w-12 text-center pt-0.5">
                  <p className="text-[18px] font-extrabold text-gray-900 leading-none">
                    {new Date(note.date).getDate()}
                  </p>
                  <p className="text-[10px] text-gray-400 font-medium mt-0.5">
                    {new Date(note.date).toLocaleDateString('en-IN', { month: 'short' }).toUpperCase()}
                  </p>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[14px] font-semibold text-gray-900">{note.by}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${roleColors[note.role] || 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                      {note.role}
                    </span>
                  </div>
                  <p className="text-[13px] text-gray-500 mt-1 line-clamp-2">{note.note}</p>
                </div>
              </button>

              {isOpen && (
                <div className="px-6 pb-5 animate-fade-in">
                  <div className="ml-16 space-y-4">
                    {/* Full note */}
                    <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <p className="text-[13px] text-gray-600 leading-relaxed">{note.note}</p>
                    </div>

                    {/* Medications */}
                    {note.medications && note.medications.length > 0 && (
                      <div>
                        <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <Pill className="w-3 h-3" /> Medications Prescribed
                        </p>
                        <div className="space-y-1.5">
                          {note.medications.map((med, i) => (
                            <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-emerald-50/50 border border-emerald-100/50">
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                              <span className="text-[13px] text-gray-700 font-medium">{med}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Instructions */}
                    {note.instructions && note.instructions.length > 0 && (
                      <div>
                        <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <AlertCircle className="w-3 h-3" /> Instructions
                        </p>
                        <div className="space-y-1.5">
                          {note.instructions.map((inst, i) => (
                            <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-medical-50/30 border border-medical-100/40">
                              <CheckCircle2 className="w-3.5 h-3.5 text-medical-500 flex-shrink-0 mt-0.5" />
                              <span className="text-[13px] text-gray-600">{inst}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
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
