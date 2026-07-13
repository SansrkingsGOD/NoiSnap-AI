import { ArrowRight, Play, Shield, Smartphone, Brain } from 'lucide-react';

interface HeroProps {
  onNavigateToDashboard?: () => void;
}

export default function Hero({ onNavigateToDashboard }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-medical-100/60 to-medical-200/30 blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-60 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-emerald-100/50 to-emerald-200/20 blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-medical-50/40 to-emerald-50/30 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #2563eb 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20 lg:pt-32 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div className="max-w-2xl">
            <div className="animate-fade-in-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-medical-50 border border-medical-100 mb-8">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[12px] font-semibold text-medical-700 tracking-wider uppercase">AI-Powered MedTech • Presentation Ready</span>
            </div>

            <h1 className="animate-fade-in-up delay-100 text-[42px] sm:text-[50px] lg:text-[56px] font-extrabold leading-[1.04] tracking-tight text-gray-900" style={{ opacity: 0 }}>
              Every foot tells
              <br />
              <span className="gradient-text">a story.</span>
              <br />
              <span className="text-gray-400 font-semibold text-[34px] sm:text-[40px] lg:text-[44px] tracking-tight">We help read it early.</span>
            </h1>

            <p className="animate-fade-in-up delay-300 mt-6 text-[17px] lg:text-[18px] leading-[1.6] text-gray-500 max-w-[520px] tracking-tight" style={{ opacity: 0 }}>
              AI-powered longitudinal diabetic foot monitoring and smart referral platform — built for Community Health Workers at the last mile. 7 screens, fully connected prototype.
            </p>

            <div className="animate-fade-in-up delay-400 mt-8 flex flex-wrap gap-3" style={{ opacity: 0 }}>
              <button onClick={onNavigateToDashboard} className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-[14px] font-semibold text-white bg-gray-900 rounded-[14px] hover:bg-black shadow-[0_8px_24px_rgba(0,0,0,0.14)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.18)] hover:-translate-y-0.5 transition-all">
                Open Prototype
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
              </button>
              <a href="#how-it-works" className="inline-flex items-center gap-2.5 px-6 py-3.5 text-[14px] font-semibold text-gray-700 bg-white border border-gray-200 rounded-[14px] hover:border-gray-300 hover:bg-gray-50 transition-all hover:-translate-y-0.5">
                <Play className="w-4 h-4 text-gray-900" strokeWidth={2} />
                How it works
              </a>
            </div>

            <div className="animate-fade-in-up delay-500 mt-10 flex items-center gap-6" style={{ opacity: 0 }}>
              {[
                { icon: Shield, label: 'HIPAA Ready' },
                { icon: Smartphone, label: 'Works Offline' },
                { icon: Brain, label: 'Edge AI • 3.2s' },
              ].map((b) => (
                <div key={b.label} className="flex items-center gap-2 text-gray-400">
                  <b.icon className="w-4 h-4" strokeWidth={1.8} />
                  <span className="text-[12.5px] font-medium tracking-tight">{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-scale-in delay-300 relative" style={{ opacity: 0 }}>
            <div className="relative mx-auto w-[300px] sm:w-[320px]">
              <div className="relative bg-white rounded-[40px] shadow-[0_20px_60px_rgba(15,23,42,0.08)] border border-gray-100 p-3">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-b-2xl z-10" />
                <div className="rounded-[32px] overflow-hidden bg-gradient-to-b from-medical-50 to-white">
                  <div className="flex items-center justify-between px-6 pt-10 pb-3">
                    <span className="text-[11px] font-semibold text-gray-900">9:41</span>
                    <div className="w-4 h-2.5 border border-gray-900 rounded-sm relative"><div className="absolute inset-[1px] right-[2px] bg-emerald-500 rounded-[1px]" /></div>
                  </div>
                  <div className="px-5 pb-8 text-center">
                    <div className="w-12 h-12 mx-auto rounded-[14px] bg-gradient-to-br from-medical-600 to-emerald-500 flex items-center justify-center mb-3 shadow-[0_4px_12px_rgba(37,99,235,0.2)]">
                      <Brain className="w-6 h-6 text-white" strokeWidth={2} />
                    </div>
                    <h3 className="text-[15px] font-bold text-gray-900 tracking-tight">Foot Analysis</h3>
                    <p className="text-[11px] text-gray-400 mt-0.5">AI-Powered • 96.4% confidence</p>
                    <div className="mt-5 bg-white rounded-[16px] p-4 shadow-sm border border-gray-100 text-left">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Risk Score</span>
                        <span className="text-[10px] font-semibold text-white bg-gray-900 px-2 py-1 rounded-full">Critical • 91</span>
                      </div>
                      <div className="flex items-end gap-2">
                        <span className="text-[32px] font-extrabold text-gray-900 leading-none tracking-tight">91</span>
                        <span className="text-[13px] text-gray-400 mb-1">/100</span>
                      </div>
                      <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full w-[91%] bg-gradient-to-r from-red-500 to-red-600 rounded-full" /></div>
                      <div className="mt-3 flex gap-2">
                        <span className="text-[11px] px-2 py-1 rounded-full bg-red-50 text-red-700 border border-red-100 font-medium">Grade 2 Ulcer • 3.78 cm²</span>
                      </div>
                    </div>
                    <button className="mt-4 w-full py-3 bg-gray-900 text-white text-[13px] font-semibold rounded-[12px] shadow-sm">View Referral Report →</button>
                  </div>
                </div>
              </div>

              <div className="absolute -right-10 top-20 glass rounded-[14px] p-3 shadow-[0_8px_24px_rgba(15,23,42,0.06)] border border-gray-100 animate-float hidden sm:flex">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-[10px] bg-emerald-50 border border-emerald-100 flex items-center justify-center"><Shield className="w-4 h-4 text-emerald-600" strokeWidth={2} /></div>
                  <div><p className="text-[11px] font-semibold text-gray-900 tracking-tight">Scan Complete</p><p className="text-[10px] text-gray-500">NoiSnap AI v2.4.1 • 3.2s</p></div>
                </div>
              </div>

              <div className="absolute -left-12 bottom-28 glass rounded-[14px] p-3 shadow-[0_8px_24px_rgba(15,23,42,0.06)] border border-gray-100 animate-float hidden sm:flex" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-[10px] bg-medical-50 border border-medical-100 flex items-center justify-center"><Brain className="w-4 h-4 text-medical-600" strokeWidth={2} /></div>
                  <div><p className="text-[11px] font-semibold text-gray-900 tracking-tight">AI Analysis</p><p className="text-[10px] text-gray-500">96.4% confidence</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}
