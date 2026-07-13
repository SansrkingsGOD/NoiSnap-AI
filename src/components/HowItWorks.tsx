import { Camera, Brain, FileText, Activity, ArrowDown } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const steps = [
  {
    step: '01',
    icon: Camera,
    title: 'Capture',
    subtitle: 'Simple Photo Capture',
    description:
      'ASHA worker takes a smartphone photo of the patient\'s foot using the NoiSnap app. No special equipment needed — works on any Android device.',
    color: 'medical',
    gradient: 'from-medical-500 to-medical-600',
    bg: 'bg-medical-50',
    border: 'border-medical-100',
    iconColor: 'text-medical-600',
  },
  {
    step: '02',
    icon: Brain,
    title: 'Analyze',
    subtitle: 'Edge AI Processing',
    description:
      'Our on-device AI model analyzes the image in seconds — detecting early signs of ulcers, calluses, infections, and neuropathy indicators, even without internet.',
    color: 'emerald',
    gradient: 'from-emerald-500 to-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    step: '03',
    icon: FileText,
    title: 'Report',
    subtitle: 'Smart Risk Assessment',
    description:
      'A comprehensive risk report is generated with severity grading using IWGDF guidelines. Each visit builds a longitudinal patient timeline for trend tracking.',
    color: 'violet',
    gradient: 'from-violet-500 to-violet-600',
    bg: 'bg-violet-50',
    border: 'border-violet-100',
    iconColor: 'text-violet-600',
  },
  {
    step: '04',
    icon: Activity,
    title: 'Refer',
    subtitle: 'Intelligent Triage',
    description:
      'High-risk patients are auto-flagged and routed to the nearest specialist through our referral network. Doctors get structured reports with AI annotations.',
    color: 'rose',
    gradient: 'from-rose-500 to-rose-600',
    bg: 'bg-rose-50',
    border: 'border-rose-100',
    iconColor: 'text-rose-600',
  },
];

export default function HowItWorks() {
  const { ref, isInView } = useInView();

  return (
    <section id="how-it-works" className="relative py-28 lg:py-36 bg-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-b from-medical-50/30 to-transparent blur-3xl" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className={`max-w-3xl mx-auto text-center mb-20 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-medical-50 border border-medical-100 mb-6">
            <Activity className="w-3.5 h-3.5 text-medical-600" />
            <span className="text-[13px] font-semibold text-medical-700 tracking-wide uppercase">
              How It Works
            </span>
          </div>
          <h2 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold text-gray-900 leading-[1.1] tracking-tight">
            Four steps to
            <br />
            <span className="gradient-text">save a limb.</span>
          </h2>
          <p className="mt-6 text-[18px] text-gray-500 leading-relaxed max-w-2xl mx-auto">
            From photo capture to specialist referral — our AI handles the complexity
            so health workers can focus on care.
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto space-y-6">
          {steps.map((step, i) => (
            <div key={step.step}>
              <div
                className={`group relative flex flex-col sm:flex-row items-start gap-6 sm:gap-8 p-8 sm:p-10 rounded-3xl bg-white border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${
                  isInView ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${i * 0.15}s`, opacity: isInView ? undefined : 0 }}
              >
                {/* Step number + Icon */}
                <div className="flex-shrink-0">
                  <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                    <step.icon className="w-7 h-7 text-white" strokeWidth={2} />
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-lg bg-white shadow-md flex items-center justify-center">
                      <span className="text-[11px] font-bold text-gray-900">{step.step}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-[22px] font-bold text-gray-900">{step.title}</h3>
                    <span className={`text-[12px] font-semibold ${step.iconColor} ${step.bg} px-3 py-1 rounded-full border ${step.border}`}>
                      {step.subtitle}
                    </span>
                  </div>
                  <p className="text-[16px] text-gray-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connector arrow */}
              {i < steps.length - 1 && (
                <div className="flex justify-center py-1">
                  <div className={`text-gray-300 ${isInView ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: `${i * 0.15 + 0.1}s`, opacity: isInView ? undefined : 0 }}>
                    <ArrowDown className="w-5 h-5" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
