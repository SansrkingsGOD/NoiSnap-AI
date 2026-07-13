import { useState, useRef, useEffect } from 'react';
import { Mic, Square, Play, Pause, Trash2, Tag, Clock } from 'lucide-react';

interface VoiceNoteRecorderProps {
  onSave: (transcript: string) => void;
}

export default function VoiceNoteRecorder({ onSave }: VoiceNoteRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [transcript, setTranscript] = useState<string>('');
  const [waveBars] = useState(() => Array.from({ length: 40 }, () => Math.random() * 100));

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let interval: number | undefined;
    if (isRecording && !isPaused) {
      interval = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, isPaused]);

  const formatTime = (s: number) => {
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];
      mr.ondataavailable = (e) => chunks.push(e.data);
      mr.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        // Mock transcription
        const mockTranscript =
          'Patient Sunita Sharma reports increased pain in right foot, rating 7 out of 10. Wound appears to have yellowish discharge with foul odor since yesterday. She mentions difficulty walking and swelling extending beyond wound margins. No fever reported but says foot feels warm to touch. She missed Metformin dose for 2 days due to medicine shortage.';
        setTranscript(mockTranscript);
        onSave(mockTranscript);
        stream.getTracks().forEach((t) => t.stop());
      };
      mr.start();
      mediaRecorderRef.current = mr;
      setIsRecording(true);
      setSeconds(0);
      setAudioUrl(null);
      setTranscript('');
    } catch {
      // Fallback mock recording if mic not available
      setIsRecording(true);
      setSeconds(0);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current?.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
    setIsPaused(false);
    if (seconds < 1) {
      // Mock if no real recording
      setAudioUrl('mock');
      const mockTranscript =
        'Patient Sunita Sharma reports increased pain in right foot, rating 7 out of 10. Wound appears to have yellowish discharge with foul odor since yesterday. She mentions difficulty walking and swelling extending beyond wound margins.';
      setTranscript(mockTranscript);
      onSave(mockTranscript);
    }
  };

  const handleDelete = () => {
    setAudioUrl(null);
    setTranscript('');
    setSeconds(0);
    onSave('');
  };

  const togglePlayback = () => {
    if (!audioRef.current && audioUrl && audioUrl !== 'mock') return;
    if (audioUrl === 'mock') {
      setIsPlaying(!isPlaying);
      setTimeout(() => setIsPlaying(false), 3000);
      return;
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center shadow-sm">
            <Mic className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-[15px] font-bold text-gray-900">Voice Note</h3>
            <p className="text-[12px] text-gray-400 mt-0.5">Record ASHA observations</p>
          </div>
          <span className="ml-auto text-[11px] font-medium text-gray-400 bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">
            Optional
          </span>
        </div>
      </div>

      <div className="p-6">
        {!audioUrl && !isRecording ? (
          /* Idle state */
          <div className="text-center py-8">
            <button
              onClick={startRecording}
              className="group mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-sky-500 to-sky-600 shadow-lg shadow-sky-500/20 hover:shadow-xl hover:shadow-sky-500/30 hover:scale-105 flex items-center justify-center transition-all duration-300"
            >
              <Mic className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
            </button>
            <p className="mt-4 text-[14px] font-semibold text-gray-900">Tap to record voice note</p>
            <p className="mt-1 text-[12px] text-gray-400 max-w-[240px] mx-auto leading-relaxed">
              Speak in Hindi, English or regional language. AI will auto-transcribe.
            </p>

            <div className="mt-6 flex items-center justify-center gap-2 text-[11px] text-gray-400">
              <Clock className="w-3 h-3" />
              <span>Max 3 minutes • Auto transcription</span>
            </div>
          </div>
        ) : isRecording ? (
          /* Recording state */
          <div className="py-4">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[13px] font-semibold text-gray-900">Recording</span>
                <span className="text-[13px] font-mono font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-md">
                  {formatTime(seconds)}
                </span>
              </div>
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="p-2 rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
            </div>

            {/* Waveform */}
            <div className="flex items-center gap-[3px] h-14 mb-6">
              {waveBars.map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-full bg-gradient-to-t from-sky-400 to-sky-500 transition-all duration-150 ${
                    isPaused ? 'opacity-40' : ''
                  }`}
                  style={{
                    height: isPaused ? '20%' : `${20 + (h * 0.8) * Math.abs(Math.sin((seconds * 2 + i) * 0.3))}%`,
                    animationDelay: `${i * 30}ms`,
                  }}
                />
              ))}
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  mediaRecorderRef.current?.stop();
                  setIsRecording(false);
                  setSeconds(0);
                }}
                className="w-12 h-12 rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
              <button
                onClick={stopRecording}
                className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20 flex items-center justify-center transition-colors"
              >
                <Square className="w-6 h-6 fill-white" />
              </button>
            </div>
          </div>
        ) : (
          /* Recorded state */
          <div className="space-y-4">
            {/* Player */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-sky-50 border border-sky-100">
              <button
                onClick={togglePlayback}
                className="w-12 h-12 rounded-xl bg-sky-500 hover:bg-sky-600 text-white shadow-sm flex items-center justify-center transition-colors flex-shrink-0"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </button>

              <div className="flex-1">
                <div className="flex items-center gap-[2px] h-6 mb-1">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-full ${isPlaying ? 'bg-sky-400' : 'bg-sky-200'}`}
                      style={{ height: `${20 + Math.random() * 80}%`, opacity: isPlaying ? 0.5 + Math.random() * 0.5 : 0.7 }}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-sky-700">{formatTime(seconds || 87)} • {transcript ? 'Transcribed' : 'Processing...'}</span>
                  <span className="text-[11px] text-sky-600/60">00:{String((seconds || 87) % 60).padStart(2, '0')}</span>
                </div>
              </div>

              <button
                onClick={handleDelete}
                className="p-2 rounded-xl text-sky-600/60 hover:text-red-500 hover:bg-white transition-colors flex-shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Transcript */}
            {transcript && (
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Auto Transcript</span>
                  <span className="ml-auto text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">96% accurate</span>
                </div>
                <p className="text-[13px] text-gray-600 leading-relaxed italic">"{transcript}"</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {['Pain 7/10', 'Yellow discharge', 'Foul odor', 'Swelling'].map((tag) => (
                    <span key={tag} className="text-[10px] font-semibold text-medical-700 bg-medical-50 px-2 py-1 rounded-md border border-medical-100">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => { setAudioUrl(null); setTranscript(''); setSeconds(0); }}
              className="w-full py-2.5 text-[13px] font-medium text-gray-500 hover:text-gray-700 transition-colors"
            >
              Record again →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
