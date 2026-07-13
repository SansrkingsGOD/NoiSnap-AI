import { Brain, Sparkles, AlertTriangle, CheckCircle2, Zap, Clock } from 'lucide-react';
import { aiSummary } from '../../data/patientDetailData';
import { useState } from 'react';

export default function AISummaryCard() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(true);

  const handleAnalyze = () => {
    setShowResult(false);
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResult(true);
    }, 2500);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-fade-in-up delay-200" style={{ opacity: 0 }}>
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-medical-500 to-emerald-500 flex items-center justify-center shadow-sm">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-gray-900">AI Analysis Summary</h3>
              <p className="text-[13px] text-gray-400 mt-0.5">
                {aiSummary.modelVersion} •{' '}
                {new Date(aiSummary.analysisTimestamp).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:flex items-center gap-1.5 text-[12px] font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
              <Sparkles className="w-3 h-3" />
              {aiSummary.confidenceScore}% confidence
            </span>
          </div>
        </div>
      </div>

      {isAnalyzing && (
        <div className="p-12 flex flex-col items-center justify-center">
          <div className="relative w-16 h-16 mb-4">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-medical-500 to-emerald-500 animate-pulse" />
            <div className="absolute inset-0 rounded-2xl flex items-center justify-center">
              <Brain className="w-8 h-8 text-white" />
            </div>
          </div>
          <p className="text-[15px] font-semibold text-gray-900 mb-1">Running AI Analysis...</p>
          <p className="text-[13px] text-gray-400">Comparing with 14 previous visits</p>
          <div className="mt-4 w-48 h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-medical-500 to-emerald-500 rounded-full shimmer-bg" style={{ width: '70%' }} />
          </div>
        </div>
      )}

      {showResult && !isAnalyzing && (
        <div className="p-6">
          {/* Overall assessment */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-red-50 to-red-100/30 border border-red-100/60 mb-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[15px] font-bold text-red-800">{aiSummary.overallAssessment}</p>
                <p className="text-[13px] text-red-600/80 mt-1">{aiSummary.riskClassification}</p>
              </div>
            </div>
          </div>

          {/* Key Findings */}
          <div className="mb-6">
            <h4 className="text-[14px] font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              Key Findings
            </h4>
            <div className="space-y-2">
              {aiSummary.keyFindings.map((finding, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-amber-50/40 border border-amber-100/40 hover:bg-amber-50/70 transition-colors">
                  <span className="text-[12px] font-bold text-amber-600 bg-amber-100 w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-[13px] text-gray-700 leading-relaxed">{finding}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <h4 className="text-[14px] font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-medical-600" />
              AI Recommendations
            </h4>
            <div className="space-y-2">
              {aiSummary.recommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-medical-50/30 border border-medical-100/40 hover:bg-medical-50/60 transition-colors">
                  <CheckCircle2 className="w-4 h-4 text-medical-500 flex-shrink-0 mt-0.5" />
                  <p className="text-[13px] text-gray-700 leading-relaxed">{rec}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Generate new analysis button */}
          <button
            onClick={handleAnalyze}
            className="mt-6 w-full group flex items-center justify-center gap-2.5 px-6 py-4 text-[15px] font-semibold text-white bg-gradient-to-r from-medical-600 to-emerald-600 rounded-2xl hover:from-medical-700 hover:to-emerald-700 transition-all duration-300 shadow-lg shadow-medical-600/20 hover:shadow-xl hover:shadow-medical-600/30 hover:-translate-y-0.5"
          >
            <Brain className="w-5 h-5" />
            Generate New AI Analysis
            <Clock className="w-4 h-4 opacity-50" />
          </button>
        </div>
      )}
    </div>
  );
}
