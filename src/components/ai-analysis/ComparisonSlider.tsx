import { useState, useRef, useCallback, useEffect } from 'react';
import { MoveHorizontal, Eye, Layers, Maximize2, Grid3X3, Scan } from 'lucide-react';
import { aiAnalysisData } from '../../data/aiAnalysisData';

type ViewMode = 'side-by-side' | 'slider' | 'overlay';

export default function ComparisonSlider() {
  const [sliderPos, setSliderPos] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('slider');
  const [showSegmentation, setShowSegmentation] = useState(true);
  const [showGrid, setShowGrid] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const data = aiAnalysisData;

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    setIsDragging(true);
    (e.target as Element).setPointerCapture(e.pointerId);
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPos(pct);
  }, [isDragging]);

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Keyboard control
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (viewMode !== 'slider') return;
      if (e.key === 'ArrowLeft') setSliderPos(p => Math.max(5, p - 2));
      if (e.key === 'ArrowRight') setSliderPos(p => Math.min(95, p + 2));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [viewMode]);

  const WoundMock = ({ isCurrent, compact = false }: { isCurrent: boolean; compact?: boolean }) => {
    const d = isCurrent ? data.images.current : data.images.previous;
    const woundSize = isCurrent
      ? { w: 96, h: 80 }
      : { w: 64, h: 52 };

    return (
      <div className="absolute inset-0">
        {/* Skin base */}
        <div
          className="absolute inset-0"
          style={{
            background: isCurrent
              ? `radial-gradient(ellipse at 55% 50%, rgba(220,50,47,0.28) 0%, transparent 52%),
                 radial-gradient(ellipse at 45% 55%, rgba(239,68,68,0.14) 0%, transparent 42%),
                 linear-gradient(135deg, #f0e6d8 0%, #e8d5c4 28%, #dcc8b5 62%, #d4bfac 100%)`
              : `radial-gradient(ellipse at 54% 50%, rgba(249,115,22,0.20) 0%, transparent 50%),
                 linear-gradient(135deg, #f2e8d8 0%, #e8d5c4 38%, #dcc8b5 100%)`,
          }}
        />
        {/* Texture */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #8a735a 1px, transparent 0)`,
            backgroundSize: '9px 9px',
          }}
        />
        {/* Wound shape */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div
            className={`rounded-[50%] border-2 ${isCurrent ? 'border-red-400/60' : 'border-orange-400/60'} border-dashed flex items-center justify-center relative`}
            style={{ width: `${woundSize.w}px`, height: `${woundSize.h}px` }}
          >
            <div
              className={`w-full h-full rounded-[50%] ${isCurrent ? 'bg-red-400/20' : 'bg-orange-400/18'}`}
              style={{
                background: isCurrent
                  ? `radial-gradient(ellipse at 40% 35%, rgba(239,68,68,0.35) 0%, rgba(220,38,38,0.22) 40%, rgba(180,30,30,0.18) 100%)`
                  : `radial-gradient(ellipse at 50% 50%, rgba(249,115,22,0.28) 0%, rgba(234,88,12,0.18) 100%)`,
              }}
            />
            {showSegmentation && isCurrent && (
              <>
                {/* Segmentation overlays */}
                <div className="absolute inset-[8%] rounded-[50%] bg-amber-400/20 border border-amber-400/30" />
                <div className="absolute top-[30%] left-[20%] w-3 h-3 rounded-full bg-red-500/40 border border-red-400/50" />
                <div className="absolute bottom-[25%] right-[18%] w-2 h-2 rounded-full bg-gray-800/30" />
              </>
            )}
            {showSegmentation && !isCurrent && (
              <div className="absolute inset-[12%] rounded-[50%] bg-amber-400/15 border border-amber-400/20" />
            )}
          </div>

          {!compact && (
            <>
              {/* Measurement lines */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex items-center gap-1">
                <div className="w-px h-4 bg-gray-400/60" />
                <span className="text-[10px] font-bold text-gray-600 bg-white/80 backdrop-blur-sm px-1.5 py-0.5 rounded-md shadow-sm border border-gray-200/50">
                  {d.measurements.width} cm
                </span>
                <div className="w-px h-4 bg-gray-400/60" />
              </div>
            </>
          )}
        </div>

        {/* Grid overlay */}
        {showGrid && (
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: `linear-gradient(rgba(37,99,235,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.25) 1px, transparent 1px)`,
              backgroundSize: '20px 20px',
            }}
          />
        )}

        {/* Date badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold backdrop-blur-md shadow-sm border ${
            isCurrent
              ? 'bg-red-500 text-white border-red-400/50'
              : 'bg-black/45 text-white border-white/10'
          }`}>
            {d.label}
          </span>
          {!compact && (
            <span className={`px-2 py-1 rounded-md text-[10px] font-bold backdrop-blur-md border ${
              isCurrent ? 'bg-red-50 text-red-700 border-red-100' : 'bg-amber-50 text-amber-700 border-amber-100'
            }`}>
              {d.riskLevel} • {d.riskScore}
            </span>
          )}
        </div>

        {/* AI confidence */}
        {!compact && (
          <div className="absolute bottom-3 left-3 px-2 py-1 rounded-lg bg-black/40 backdrop-blur-md text-white text-[10px] font-medium flex items-center gap-1">
            <Scan className="w-3 h-3" />
            AI {d.aiConfidence}% conf.
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-medical-500 to-emerald-500 flex items-center justify-center shadow-sm">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-[16px] font-bold text-gray-900">Wound Comparison</h3>
            <p className="text-[12px] text-gray-400">Drag to compare • {data.progression.daysBetween} days apart</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* View mode toggle */}
          <div className="hidden sm:flex items-center bg-gray-50 p-1 rounded-xl">
            {[
              { id: 'slider' as ViewMode, label: 'Slider' },
              { id: 'side-by-side' as ViewMode, label: 'Side by Side' },
              { id: 'overlay' as ViewMode, label: 'Overlay' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setViewMode(m.id)}
                className={`px-3 py-1.5 text-[12px] font-semibold rounded-lg transition-all ${
                  viewMode === m.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="w-px h-6 bg-gray-200 hidden sm:block" />

          <button
            onClick={() => setShowSegmentation(!showSegmentation)}
            className={`p-2 rounded-xl border transition-all ${showSegmentation ? 'bg-medical-50 border-medical-200 text-medical-700' : 'bg-white border-gray-200 text-gray-400 hover:text-gray-600'}`}
            title="AI Segmentation"
          >
            <Layers className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`p-2 rounded-xl border transition-all ${showGrid ? 'bg-medical-50 border-medical-200 text-medical-700' : 'bg-white border-gray-200 text-gray-400 hover:text-gray-600'}`}
            title="Measurement grid"
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-xl bg-white border border-gray-200 text-gray-400 hover:text-gray-600 transition-colors">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main comparison area */}
      <div className="p-4 lg:p-6 bg-[#f8f9fb]">
        {viewMode === 'slider' && (
          <div
            ref={containerRef}
            className="relative rounded-[20px] overflow-hidden bg-[#faf6f1] aspect-[16/10] lg:aspect-[16/9] border border-gray-200 select-none"
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            {/* Previous image (full) */}
            <div className="absolute inset-0">
              <WoundMock isCurrent={false} />
            </div>

            {/* Current image (clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <div className="absolute inset-0" style={{ width: '100%' }}>
                <WoundMock isCurrent={true} />
              </div>
            </div>

            {/* Slider handle */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.1),0_2px_8px_rgba(0,0,0,0.2)] z-10"
              style={{ left: `${sliderPos}%` }}
            >
              <div
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-xl border border-gray-200 flex items-center justify-center cursor-ew-resize transition-transform ${isDragging ? 'scale-110 shadow-2xl' : 'hover:scale-105'}`}
                onPointerDown={handlePointerDown}
              >
                <MoveHorizontal className="w-5 h-5 text-gray-600" />
              </div>
              {/* Labels on handle */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none">
                <span className="text-[10px] font-bold text-white bg-black/50 backdrop-blur-md px-2 py-1 rounded-full whitespace-nowrap">DRAG</span>
              </div>
            </div>

            {/* Center hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md text-white text-[11px] font-medium flex items-center gap-2 pointer-events-none">
              <MoveHorizontal className="w-3 h-3" />
              Drag to compare • Arrow keys ← → 
            </div>
          </div>
        )}

        {viewMode === 'side-by-side' && (
          <div className="grid grid-cols-2 gap-4">
            <div className="relative rounded-[20px] overflow-hidden bg-[#faf6f1] aspect-[4/3] border border-gray-200">
              <WoundMock isCurrent={false} />
            </div>
            <div className="relative rounded-[20px] overflow-hidden bg-[#faf6f1] aspect-[4/3] border border-red-200 ring-2 ring-red-100">
              <WoundMock isCurrent={true} />
            </div>
          </div>
        )}

        {viewMode === 'overlay' && (
          <div className="relative rounded-[20px] overflow-hidden bg-[#faf6f1] aspect-[16/10] lg:aspect-[16/9] border border-gray-200">
            <WoundMock isCurrent={false} />
            <div className="absolute inset-0 mix-blend-multiply opacity-70">
              <WoundMock isCurrent={true} />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md text-white text-[12px] font-semibold flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Overlay: Previous + Current blended
            </div>
          </div>
        )}
      </div>

      {/* Bottom metrics bar */}
      <div className="px-6 py-4 bg-white border-t border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="text-center sm:text-left">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Area Change</p>
          <p className="text-[18px] font-extrabold text-red-600 mt-1">+{data.progression.areaChange.percent}%</p>
          <p className="text-[11px] text-gray-400">{data.images.previous.measurements.area} → {data.images.current.measurements.area} cm²</p>
        </div>
        <div className="text-center sm:text-left">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Depth Change</p>
          <p className="text-[18px] font-extrabold text-red-600 mt-1">+{data.progression.depthChange.percent}%</p>
          <p className="text-[11px] text-gray-400">{data.images.previous.measurements.depth} → {data.images.current.measurements.depth} mm</p>
        </div>
        <div className="text-center sm:text-left">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Risk Change</p>
          <p className="text-[18px] font-extrabold text-red-600 mt-1">+{data.progression.riskScoreChange.absolute}</p>
          <p className="text-[11px] text-gray-400">{data.images.previous.riskScore} → {data.images.current.riskScore}</p>
        </div>
        <div className="text-center sm:text-left">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Growth Rate</p>
          <p className="text-[18px] font-extrabold text-gray-900 mt-1">{data.progression.dailyGrowthRate}</p>
          <p className="text-[11px] text-gray-400">cm²/day • Critical rate</p>
        </div>
      </div>
    </div>
  );
}
