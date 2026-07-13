import { Mic, Play, Pause, Tag } from 'lucide-react';
import { voiceNotes } from '../../data/patientDetailData';
import { useState } from 'react';

export default function VoiceNotesCard() {
  const [playing, setPlaying] = useState<string | null>(null);
  const [expandedTranscript, setExpandedTranscript] = useState<string | null>(voiceNotes[0].id);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-fade-in-up delay-400" style={{ opacity: 0 }}>
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center shadow-sm">
            <Mic className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-[17px] font-bold text-gray-900">Voice Notes</h3>
            <p className="text-[13px] text-gray-400 mt-0.5">{voiceNotes.length} recordings by ASHA worker</p>
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-50">
        {voiceNotes.map((note) => {
          const isPlaying = playing === note.id;
          const isExpanded = expandedTranscript === note.id;

          return (
            <div key={note.id} className="px-6 py-5 hover:bg-gray-50/30 transition-colors">
              {/* Player row */}
              <div className="flex items-center gap-4 mb-3">
                <button
                  onClick={() => setPlaying(isPlaying ? null : note.id)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 shadow-sm ${
                    isPlaying
                      ? 'bg-sky-500 text-white shadow-sky-500/20'
                      : 'bg-sky-50 text-sky-600 hover:bg-sky-100'
                  }`}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>

                <div className="flex-1 min-w-0">
                  {/* Waveform visualization */}
                  <div className="flex items-center gap-[2px] h-6">
                    {Array.from({ length: 32 }).map((_, i) => {
                      const h = Math.random() * 100;
                      return (
                        <div
                          key={i}
                          className={`flex-1 rounded-full transition-all duration-300 ${
                            isPlaying ? 'bg-sky-400' : 'bg-gray-200'
                          }`}
                          style={{
                            height: `${Math.max(15, h)}%`,
                            opacity: isPlaying ? 0.4 + Math.random() * 0.6 : 0.5,
                          }}
                        />
                      );
                    })}
                  </div>
                </div>

                <span className="text-[13px] font-semibold text-gray-500 flex-shrink-0">{note.duration}</span>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="text-[12px] text-gray-400">
                  {new Date(note.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
                <span className="text-gray-300">•</span>
                <span className="text-[12px] text-gray-400">By {note.by}</span>
                <div className="flex items-center gap-1.5 ml-auto flex-wrap">
                  {note.tags.map((tag) => (
                    <span key={tag} className="flex items-center gap-1 text-[10px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-100">
                      <Tag className="w-2.5 h-2.5" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Transcript */}
              <button
                onClick={() => setExpandedTranscript(isExpanded ? null : note.id)}
                className="text-[12px] font-semibold text-medical-600 hover:text-medical-700 transition-colors mb-2"
              >
                {isExpanded ? 'Hide Transcript ↑' : 'Show Transcript ↓'}
              </button>

              {isExpanded && (
                <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 animate-fade-in mt-1">
                  <p className="text-[13px] text-gray-600 leading-relaxed italic">
                    "{note.transcript}"
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Record new */}
      <div className="px-6 py-4 border-t border-gray-100">
        <button className="w-full flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-semibold text-sky-700 bg-sky-50 rounded-xl border border-sky-100 hover:bg-sky-100 transition-colors">
          <Mic className="w-4 h-4" />
          Record New Voice Note
        </button>
      </div>
    </div>
  );
}
