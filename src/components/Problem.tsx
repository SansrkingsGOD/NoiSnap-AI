import { AlertTriangle, Users, Clock, TrendingDown } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const stats = [
  {
    icon: Users,
    value: '537M',
    label: 'Adults living with diabetes globally',
    color: 'medical' as const,
  },
  {
    icon: AlertTriangle,
    value: '25%',
    label: 'Will develop a foot ulcer in lifetime',
    color: 'red' as const,
  },
  {
    icon: Clock,
    value: '85%',
    label: 'Of amputations are preventable with early care',
    color: 'emerald' as const,
  },
  {
    icon: TrendingDown,
    value: '<5%',
    label: 'Get timely screening in rural India',
    color: 'amber' as const,
  },
];

const colorMap = {
  medical: {
    bg: 'bg-medical-50',
    icon: 'text-medical-600',
    border: 'border-medical-100',
    valueTxt: 'text-medical-600',
  },
  red: {
    bg: 'bg-red-50',
    icon: 'text-red-500',
    border: 'border-red-100',
    valueTxt: 'text-red-500',
  },
  emerald: {
    bg: 'bg-emerald-50',
    icon: 'text-emerald-600',
    border: 'border-emerald-100',
    valueTxt: 'text-emerald-600',
  },
  amber: {
    bg: 'bg-amber-50',
    icon: 'text-amber-600',
    border: 'border-amber-100',
    valueTxt: 'text-amber-600',
  },
};

export default function Problem() {
  const { ref, isInView } = useInView();

  return (
    <section id="problem" className="relative py-28 lg:py-36 bg-gradient-to-b from-white via-gray-50/50 to-white overflow-hidden">
      {/* Background decor */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-red-50/40 to-transparent blur-3xl" />
      <div className="absolute bottom-20 left-0 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-medical-50/30 to-transparent blur-3xl" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className={`max-w-3xl mx-auto text-center mb-20 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 mb-6">
            <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
            <span className="text-[13px] font-semibold text-red-600 tracking-wide uppercase">
              The Problem
            </span>
          </div>
          <h2 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold text-gray-900 leading-[1.1] tracking-tight">
            A silent crisis
            <br />
            <span className="text-gray-400">hiding in plain sight.</span>
          </h2>
          <p className="mt-6 text-[18px] text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Diabetic foot complications are the leading cause of non-traumatic amputations worldwide.
            In rural communities, most cases go undetected until it's too late.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => {
            const colors = colorMap[stat.color];
            return (
              <div
                key={stat.value}
                className={`group relative p-7 rounded-3xl bg-white border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1 ${
                  isInView ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${i * 0.12}s`, opacity: isInView ? undefined : 0 }}
              >
                <div className={`w-12 h-12 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
                  <stat.icon className={`w-5 h-5 ${colors.icon}`} />
                </div>
                <p className={`text-[40px] font-extrabold ${colors.valueTxt} leading-none tracking-tight`}>
                  {stat.value}
                </p>
                <p className="mt-3 text-[14px] text-gray-500 leading-relaxed">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Callout */}
        <div className={`mt-16 max-w-3xl mx-auto ${isInView ? 'animate-fade-in-up delay-600' : 'opacity-0'}`} style={{ opacity: isInView ? undefined : 0 }}>
          <div className="relative p-8 rounded-3xl bg-gradient-to-r from-gray-900 to-gray-800 text-white overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '24px 24px'
            }} />
            <div className="relative text-center">
              <p className="text-[20px] sm:text-[24px] font-bold leading-snug">
                "Every 20 seconds, someone loses a limb
                <br className="hidden sm:block" />
                to diabetes-related complications."
              </p>
              <p className="mt-4 text-[14px] text-gray-400 font-medium">
                — International Diabetes Federation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
