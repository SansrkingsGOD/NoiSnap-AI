import {
  Cpu,
  WifiOff,
  BarChart3,
  Globe2,
  ShieldCheck,
  Layers,
  Smartphone,
  GitBranch,
  Sparkles,
} from 'lucide-react';
import { useInView } from '../hooks/useInView';

const features = [
  {
    icon: Cpu,
    title: 'On-Device AI',
    description: 'TFLite models run directly on the phone for instant inference — no cloud dependency, no latency.',
    gradient: 'from-medical-500 to-medical-600',
    bg: 'bg-medical-50',
  },
  {
    icon: WifiOff,
    title: 'Offline-First',
    description: 'Full functionality without internet. Data syncs automatically when connectivity is restored.',
    gradient: 'from-emerald-500 to-emerald-600',
    bg: 'bg-emerald-50',
  },
  {
    icon: BarChart3,
    title: 'Longitudinal Tracking',
    description: 'Track foot health over time. Our AI detects subtle changes across visits that humans might miss.',
    gradient: 'from-violet-500 to-violet-600',
    bg: 'bg-violet-50',
  },
  {
    icon: Globe2,
    title: 'Multi-Language',
    description: 'Interface available in Hindi, Tamil, Telugu, and 10+ regional languages for rural accessibility.',
    gradient: 'from-sky-500 to-sky-600',
    bg: 'bg-sky-50',
  },
  {
    icon: ShieldCheck,
    title: 'Clinical-Grade Security',
    description: 'End-to-end encryption, HIPAA-ready architecture, and local data sovereignty compliance.',
    gradient: 'from-rose-500 to-rose-600',
    bg: 'bg-rose-50',
  },
  {
    icon: Layers,
    title: 'IWGDF Guidelines',
    description: 'Risk stratification based on International Working Group on Diabetic Foot classification system.',
    gradient: 'from-amber-500 to-amber-600',
    bg: 'bg-amber-50',
  },
  {
    icon: Smartphone,
    title: 'Low-End Device Support',
    description: 'Optimized for Android Go and budget smartphones. Works with as low as 2GB RAM.',
    gradient: 'from-teal-500 to-teal-600',
    bg: 'bg-teal-50',
  },
  {
    icon: GitBranch,
    title: 'Smart Referral Network',
    description: 'AI-driven triage routes patients to nearest available specialist based on severity and proximity.',
    gradient: 'from-indigo-500 to-indigo-600',
    bg: 'bg-indigo-50',
  },
  {
    icon: Sparkles,
    title: 'Auto Risk Reports',
    description: 'Generate structured PDF reports with AI annotations, comparison images, and recommended actions.',
    gradient: 'from-pink-500 to-pink-600',
    bg: 'bg-pink-50',
  },
];

export default function Features() {
  const { ref, isInView } = useInView();

  return (
    <section id="features" className="relative py-28 lg:py-36 bg-gradient-to-b from-white via-gray-50/30 to-white overflow-hidden">
      {/* Background */}
      <div className="absolute top-40 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-medical-50/40 to-transparent blur-3xl" />
      <div className="absolute bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-emerald-50/30 to-transparent blur-3xl" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className={`max-w-3xl mx-auto text-center mb-20 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-[13px] font-semibold text-emerald-700 tracking-wide uppercase">
              Features
            </span>
          </div>
          <h2 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold text-gray-900 leading-[1.1] tracking-tight">
            Built for the
            <br />
            <span className="gradient-text">last mile.</span>
          </h2>
          <p className="mt-6 text-[18px] text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Every feature is designed with rural health workers in mind — simple, fast, and reliable,
            even in the most resource-constrained environments.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`group relative p-8 rounded-3xl bg-white border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 0.08}s`, opacity: isInView ? undefined : 0 }}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                <feature.icon className="w-5 h-5 text-white" strokeWidth={2} />
              </div>

              {/* Content */}
              <h3 className="text-[18px] font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-[15px] text-gray-500 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 rounded-3xl ${feature.bg} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
