import { Camera, AlertTriangle, TrendingUp, ZoomIn, ArrowRight } from 'lucide-react';
import { woundImages } from '../../data/patientDetailData';

const statusConfig = {
  active:    { label: 'Active',    color: 'bg-orange-50 text-orange-700 border-orange-100' },
  healing:   { label: 'Healing',   color: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
  healed:    { label: 'Healed',    color: 'bg-green-50 text-green-700 border-green-100' },
  worsening: { label: 'Worsening', color: 'bg-red-50 text-red-600 border-red-100' },
};

export default function WoundComparison() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-fade-in-up delay-100" style={{ opacity: 0 }}>
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center shadow-sm">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-gray-900">Wound Comparison</h3>
              <p className="text-[13px] text-gray-400 mt-0.5">AI-powered longitudinal analysis</p>
            </div>
          </div>
          <button className="flex items-center gap-1.5 text-[13px] font-semibold text-medical-600 hover:text-medical-700 transition-colors">
            <ZoomIn className="w-3.5 h-3.5" />
            Full View
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {woundImages.map((img, i) => {
            const sc = statusConfig[img.status];
            return (
              <div key={img.id} className="group">
                {/* Image placeholder */}
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 aspect-[4/3] mb-4">
                  {/* Simulated medical image with overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `
                        radial-gradient(ellipse at 55% 50%, rgba(${img.status === 'worsening' ? '220,50,47' : '249,115,22'},0.25) 0%, transparent 50%),
                        radial-gradient(ellipse at 45% 55%, rgba(${img.status === 'worsening' ? '239,68,68' : '251,146,60'},0.15) 0%, transparent 40%),
                        linear-gradient(135deg, #f0e6d8 0%, #e8d5c4 30%, #dcc8b5 60%, #d4bfac 100%)
                      `,
                    }}
                  />
                  {/* Skin texture pattern */}
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, rgba(180,150,120,0.4) 1px, transparent 0)`,
                    backgroundSize: '8px 8px',
                  }} />

                  {/* Wound indicator */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div
                      className={`rounded-full border-2 border-dashed ${img.status === 'worsening' ? 'border-red-400' : 'border-orange-400'}`}
                      style={{
                        width: img.status === 'worsening' ? '90px' : '60px',
                        height: img.status === 'worsening' ? '75px' : '50px',
                      }}
                    >
                      <div className={`w-full h-full rounded-full ${img.status === 'worsening' ? 'bg-red-400/30' : 'bg-orange-400/25'}`} />
                    </div>
                  </div>

                  {/* AI analysis overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <p className="text-[11px] text-white/70 font-medium">AI Detection Overlay</p>
                    <p className="text-[13px] text-white font-semibold mt-0.5">{img.location}</p>
                  </div>

                  {/* Date badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-sm text-[11px] font-semibold text-white">
                    {new Date(img.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </div>

                  {/* Status badge */}
                  <div className="absolute top-3 right-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-semibold border ${sc.color}`}>
                      {img.status === 'worsening' && <AlertTriangle className="w-3 h-3" />}
                      {img.status === 'active' && <TrendingUp className="w-3 h-3" />}
                      {sc.label}
                    </span>
                  </div>

                  {/* Risk score */}
                  <div className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center">
                    <span className="text-[14px] font-bold text-white leading-none">{img.riskScore}</span>
                    <span className="text-[8px] text-white/60">RISK</span>
                  </div>
                </div>

                {/* Caption */}
                <div>
                  <p className="text-[14px] font-semibold text-gray-900 mb-1">{i === 0 ? '📍 Current Visit' : '📌 Previous Visit'}</p>
                  <p className="text-[12px] text-gray-500 mb-3">{img.label}</p>

                  {/* AI Findings */}
                  <div className="space-y-1.5">
                    {img.aiFindings.map((finding, fi) => (
                      <div key={fi} className="flex items-start gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${
                          img.status === 'worsening' ? 'bg-red-400' : 'bg-orange-400'
                        }`} />
                        <span className="text-[12px] text-gray-500 leading-relaxed">{finding}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Change summary */}
        <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-red-50 to-orange-50 border border-red-100/60">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-4 h-4 text-red-600" />
            </div>
            <div>
              <p className="text-[14px] font-semibold text-red-800">Wound Progression Detected</p>
              <p className="text-[13px] text-red-600/80 leading-relaxed mt-1">
                AI comparison shows wound area increased by <strong>50%</strong> (1.54 cm² → 3.78 cm²) over 17 days.
                Grade escalated from 1 to 2. Periulcer maceration is a new finding.
              </p>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-gray-500">Previous:</span>
                  <span className="text-[13px] font-bold text-orange-600">76/100</span>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400" />
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-gray-500">Current:</span>
                  <span className="text-[13px] font-bold text-red-600">91/100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
