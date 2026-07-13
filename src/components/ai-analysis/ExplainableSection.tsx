import { useState } from 'react';
import { Brain, Eye, Lightbulb, Sparkles, ChevronDown, ChevronUp, Zap, Target } from 'lucide-react';
import { aiAnalysisData } from '../../data/aiAnalysisData';

export default function ExplainableSection() {
  const [expandedFeature, setExpandedFeature] = useState<string | null>(aiAnalysisData.explainableFeatures[0].feature);
  const [showAttention, setShowAttention] = useState(true);

  const data = aiAnalysisData;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center shadow-sm">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-[16px] font-bold text-gray-900">Explainable AI Reasoning</h3>
              <p className="text-[12px] text-gray-400 mt-0.5">How the AI reached its conclusion</p>
            </div>
          </div>
          <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-violet-50 text-violet-700 border border-violet-100">
            <Eye className="w-3 h-3" />
            XAI Enabled
          </span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Attention map visualization */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-[13px] font-semibold text-gray-900 flex items-center gap-2">
              <Target className="w-4 h-4 text-violet-500" />
              AI Attention Heatmap
            </p>
            <button
              onClick={() => setShowAttention(!showAttention)}
              className="text-[11px] font-semibold text-violet-600 hover:text-violet-700 transition-colors"
            >
              {showAttention ? 'Hide' : 'Show'}
            </button>
          </div>

          {showAttention && (
            <div className="relative rounded-2xl overflow-hidden bg-[#faf6f1] aspect-[16/9] border border-gray-200 animate-fade-in">
              {/* Base wound */}
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse at 55% 50%, rgba(220,50,47,0.22) 0%, transparent 52%), linear-gradient(135deg, #f0e6d8 0%, #e8d5c4 40%, #dcc8b5 100%)`,
                }}
              />
              {/* Attention heatmap blobs */}
              <div className="absolute top-[35%] left-[48%] w-24 h-20 rounded-[50%] bg-red-500/30 blur-[6px] border border-red-400/40" />
              <div className="absolute top-[42%] left-[52%] w-16 h-14 rounded-[50%] bg-orange-500/25 blur-[4px] border border-orange-400/30" />
              <div className="absolute top-[55%] left-[45%] w-20 h-16 rounded-[50%] bg-amber-500/20 blur-[8px]" />
              <div className="absolute bottom-[25%] right-[35%] w-12 h-10 rounded-[50%] bg-red-400/20 blur-[4px]" />

              {/* Grid */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(rgba(124,58,237,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.3) 1px, transparent 1px)`,
                  backgroundSize: '28px 28px',
                }}
              />

              {/* Labels */}
              <div className="absolute top-[30%] left-[58%] px-2 py-1 rounded-lg bg-violet-600 text-white text-[10px] font-semibold shadow-lg">
                Highest attention • Wound edge
              </div>
              <div className="absolute bottom-[30%] left-[20%] px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white text-[10px] font-medium">
                Erythema zone detected
              </div>

              {/* Legend */}
              <div className="absolute bottom-3 right-3 p-2.5 rounded-xl bg-white/90 backdrop-blur-md border border-gray-100 shadow-lg">
                <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Attention</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-12 h-2 rounded-full bg-gradient-to-r from-violet-100 via-orange-300 to-red-500" />
                  <span className="text-[9px] text-gray-400">Low → High</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Feature importance */}
        <div>
          <p className="text-[13px] font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            Feature Importance — Why this risk score?
          </p>
          <div className="space-y-2">
            {data.explainableFeatures.map((feat) => {
              const isExpanded = expandedFeature === feat.feature;
              const importanceColor =
                feat.importance >= 85 ? 'from-red-400 to-red-500' :
                feat.importance >= 70 ? 'from-orange-400 to-orange-500' :
                'from-amber-400 to-amber-500';

              return (
                <div key={feat.feature} className={`rounded-xl border transition-all ${isExpanded ? 'bg-violet-50/30 border-violet-100 shadow-sm' : 'bg-gray-50/50 border-gray-100 hover:border-gray-200'}`}>
                  <button
                    onClick={() => setExpandedFeature(isExpanded ? null : feat.feature)}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left"
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${importanceColor} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                      <span className="text-[11px] font-bold text-white">{feat.importance}</span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[13px] font-semibold text-gray-900 truncate">{feat.feature}</span>
                        {feat.detected && (
                          <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                        )}
                      </div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden max-w-[160px]">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${importanceColor} transition-all duration-700`}
                            style={{ width: `${feat.importance}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-medium text-gray-400">{feat.confidence}% conf.</span>
                      </div>
                    </div>

                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 animate-fade-in">
                      <div className="ml-11 p-3 rounded-xl bg-white border border-violet-100/60">
                        <p className="text-[13px] text-gray-600 leading-relaxed">{feat.description}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <span className={`text-[11px] font-semibold px-2 py-1 rounded-md ${feat.detected ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-gray-100 text-gray-600 border border-gray-200'}`}>
                            {feat.detected ? '✓ Detected' : 'Not detected'}
                          </span>
                          <span className="text-[11px] text-gray-400">AI confidence: {feat.confidence}%</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Clinical reasoning summary */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-medical-50 to-emerald-50/30 border border-medical-100/50">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-medical-500 to-emerald-500 flex items-center justify-center flex-shrink-0 shadow-sm">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-[14px] font-bold text-gray-900">Clinical Reasoning Summary</p>
              <p className="text-[13px] text-gray-600 leading-relaxed mt-2">
                The AI model classified this wound as <strong className="text-red-700">Grade 2 with critical risk (91/100)</strong> based on
                multi-modal analysis across 7 key features. Primary drivers are rapid ulcer expansion (importance 96),
                exudate characteristics suggesting infection (88), and periwound erythema indicating inflammatory response (84).
                Longitudinal comparison shows accelerating deterioration — growth rate of 0.132 cm²/day exceeds critical threshold,
                and wound bed composition (40% slough, 15% necrotic) indicates biofilm formation requiring specialist intervention.
              </p>
              <div className="mt-3 flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white border border-gray-200 text-gray-600 flex items-center gap-1">
                  <Zap className="w-3 h-3 text-amber-500" />
                  Model: {data.modelVersion}
                </span>
                <span className="text-[11px] font-medium text-gray-400">
                  {new Date(data.analysisTimestamp).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
