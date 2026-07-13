import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Download,
  Share2,
  MapPin,
  Phone,
  Building2,
  User,
  Calendar,
  ArrowRight,
  FileText,
  ExternalLink,
  Truck,
  Heart,
} from 'lucide-react';
import { aiAnalysisData } from '../../data/aiAnalysisData';

interface ActionReferralProps {
  onGenerateReferral?: () => void;
}

export default function ActionReferral({ onGenerateReferral }: ActionReferralProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [showReferralForm, setShowReferralForm] = useState(false);

  const data = aiAnalysisData;
  const rec = data.recommendations;
  const referral = data.referral;

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => setIsDownloading(false), 2000);
  };

  const handleGenerateReferral = () => {
    if (onGenerateReferral) {
      onGenerateReferral();
    } else {
      setShowReferralForm(!showReferralForm);
    }
  };

  return (
    <div className="space-y-6">
      {/* Recommended Actions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-medical-500 to-emerald-500 flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-[16px] font-bold text-gray-900">Recommended Actions</h3>
              <p className="text-[12px] text-gray-400">AI-generated clinical guidance</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Immediate */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-lg bg-red-100 flex items-center justify-center">
                <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
              </div>
              <span className="text-[13px] font-bold text-gray-900">Immediate — Within 24 Hours</span>
              <span className="ml-auto text-[10px] font-bold px-2 py-1 rounded-md bg-red-500 text-white">URGENT</span>
            </div>
            <div className="space-y-2.5">
              {rec.immediate.map((action, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-red-50/50 border border-red-100/60 hover:bg-red-50 transition-colors">
                  <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-[13px] text-gray-700 leading-relaxed">{action}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Short-term */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-lg bg-amber-100 flex items-center justify-center">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <span className="text-[13px] font-bold text-gray-900">Short-term — Within 1 Week</span>
            </div>
            <div className="space-y-2.5">
              {rec.shortTerm.map((action, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-amber-50/40 border border-amber-100/50 hover:bg-amber-50 transition-colors">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-[13px] text-gray-700 leading-relaxed">{action}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Monitoring */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-lg bg-medical-100 flex items-center justify-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-medical-600" />
              </div>
              <span className="text-[13px] font-bold text-gray-900">Ongoing Monitoring</span>
            </div>
            <div className="space-y-2.5">
              {rec.monitoring.map((action, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-medical-50/30 border border-medical-100/50 hover:bg-medical-50/50 transition-colors">
                  <CheckCircle2 className="w-4 h-4 text-medical-500 flex-shrink-0 mt-0.5" />
                  <p className="text-[13px] text-gray-600 leading-relaxed">{action}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Referral Recommendation — Hero Card */}
      <div className="relative bg-white rounded-2xl border-2 border-violet-200 shadow-lg shadow-violet-500/10 overflow-hidden">
        {/* Top accent */}
        <div className="h-1.5 bg-gradient-to-r from-violet-500 via-medical-500 to-emerald-500" />

        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center shadow-md shadow-violet-500/20">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-[17px] font-bold text-gray-900">Referral Recommendation</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[11px] font-bold px-2 py-1 rounded-lg bg-red-500 text-white animate-pulse">
                    {referral.priority} Priority
                  </span>
                  <span className="text-[11px] text-gray-500">
                    AI suggests referral within 24h
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Doctor & Facility */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-violet-50 to-medical-50/50 border border-violet-100/60 mb-5">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white border border-violet-100 shadow-sm flex items-center justify-center text-[18px] font-bold text-violet-700 flex-shrink-0">
                MA
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[16px] font-bold text-gray-900">{referral.suggestedDoctor}</p>
                <p className="text-[12px] text-violet-600 font-medium mt-0.5">{referral.qualification}</p>
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <span className="flex items-center gap-1 text-[12px] text-gray-500">
                    <Building2 className="w-3 h-3" />
                    {referral.facility}
                  </span>
                  <span className="flex items-center gap-1 text-[12px] text-gray-500">
                    <MapPin className="w-3 h-3" />
                    {referral.distance}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] px-2 py-1 rounded-lg bg-white border border-violet-100 text-violet-700 font-medium">
                    {referral.department}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-gray-500">
                    <Calendar className="w-3 h-3" />
                    {referral.availability}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-gray-100">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-[12px] font-medium text-gray-700">{referral.contactPhone}</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-gray-100">
                <span className="text-[12px]">💰</span>
                <span className="text-[12px] font-medium text-gray-700 truncate">{referral.estimatedCost}</span>
              </div>
            </div>
          </div>

          {/* Reason */}
          <div className="mb-5">
            <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Referral Reason</p>
            <p className="text-[13px] text-gray-600 leading-relaxed p-3 rounded-xl bg-gray-50 border border-gray-100">
              {referral.reason}
            </p>
          </div>

          {/* AI Justification */}
          <div className="mb-5">
            <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-2">AI Justification</p>
            <div className="space-y-2">
              {referral.aiJustification.map((j, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-medical-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[10px] font-bold text-medical-700">{i + 1}</span>
                  </div>
                  <p className="text-[12px] text-gray-600 leading-relaxed">{j}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Transport */}
          {(referral.transportNeeded || referral.escortNeeded) && (
            <div className="flex items-center gap-3 mb-5 p-3 rounded-xl bg-amber-50 border border-amber-100">
              <Truck className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span className="text-[12px] font-medium text-amber-800">
                {referral.transportNeeded && 'Transport assistance needed'}
                {referral.transportNeeded && referral.escortNeeded && ' • '}
                {referral.escortNeeded && 'Family escort recommended — patient has mobility difficulty'}
              </span>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleGenerateReferral}
              className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 text-[14px] font-semibold text-white bg-gradient-to-r from-violet-600 to-medical-600 rounded-xl shadow-lg shadow-violet-600/20 hover:shadow-xl hover:shadow-violet-600/30 hover:-translate-y-0.5 transition-all"
            >
              <Heart className="w-4 h-4" />
              Generate Referral Letter
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="px-5 py-3.5 text-[13px] font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
              <ExternalLink className="w-4 h-4" />
              Contact Facility
            </button>
          </div>

          {showReferralForm && (
            <div className="mt-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-100 animate-fade-in">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="text-[13px] font-bold text-emerald-800">Referral Letter Generated</span>
              </div>
              <p className="text-[12px] text-emerald-700/80 leading-relaxed">
                Formal referral letter with AI findings, wound images, and patient history has been prepared.
                It will be auto-shared with {referral.facility} via NoiSnap referral network and SMS to patient family.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Download / Share Report */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h4 className="text-[14px] font-bold text-gray-900 mb-4">Export & Share</h4>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-semibold text-white bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl hover:from-black hover:to-gray-900 transition-all shadow-md hover:shadow-lg disabled:opacity-60"
          >
            {isDownloading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Generating PDF...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Download Report
              </>
            )}
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            <Share2 className="w-4 h-4" />
            Share with Doctor
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-semibold text-medical-700 bg-medical-50 border border-medical-100 rounded-xl hover:bg-medical-100 transition-colors">
            <FileText className="w-4 h-4" />
            Print Summary
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl hover:bg-emerald-100 transition-colors">
            <Phone className="w-4 h-4" />
            WhatsApp Family
          </button>
        </div>

        <div className="mt-4 p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Report includes AI analysis, wound images with segmentation overlay, progression charts, and referral letter.
            Encrypted PDF — password: patient DOB (DDMMYYYY). HIPAA compliant.
          </p>
        </div>
      </div>
    </div>
  );
}
