import { Heart, TrendingUp, MapPin, Clock } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { useEffect, useState } from 'react';

const impactStats = [
  {
    icon: Heart,
    value: 10000,
    suffix: '+',
    label: 'Screenings Targeted',
    subtext: 'in first year of deployment',
    gradient: 'from-rose-500 to-rose-600',
  },
  {
    icon: TrendingUp,
    value: 85,
    suffix: '%',
    label: 'Early Detection Rate',
    subtext: 'with AI-assisted screening',
    gradient: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: MapPin,
    value: 500,
    suffix: '+',
    label: 'Villages Mapped',
    subtext: 'across pilot regions',
    gradient: 'from-medical-500 to-medical-600',
  },
  {
    icon: Clock,
    value: 3,
    suffix: 'min',
    label: 'Average Scan Time',
    subtext: 'from capture to report',
    gradient: 'from-violet-500 to-violet-600',
  },
];

function AnimatedCounter({ target, suffix, isInView }: { target: number; suffix: string; isInView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let current = 0;
    const increment = target / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  const formattedValue = target >= 1000
    ? count >= 1000
      ? `${(count / 1000).toFixed(count >= target ? 0 : 1)}K`
      : count.toString()
    : count.toString();

  return (
    <span>
      {target >= 10000 ? `${Math.floor(count / 1000)}K` : formattedValue}{suffix}
    </span>
  );
}

const testimonials = [
  {
    quote: "NoiSnap changed everything for us. We can now screen patients in minutes instead of waiting for a specialist visit that may never come.",
    name: "Dr. Priya Sharma",
    role: "PHC Medical Officer, Rajasthan",
    avatar: "PS",
  },
  {
    quote: "The app is so simple, even our newest ASHA workers learned to use it in one training session. The AI catches things we would miss.",
    name: "Meera Devi",
    role: "ASHA Supervisor, Bihar",
    avatar: "MD",
  },
];

export default function Impact() {
  const { ref, isInView } = useInView();
  const { ref: ref2, isInView: isInView2 } = useInView();

  return (
    <section id="impact" className="relative py-28 lg:py-36 bg-white overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-gradient-to-b from-emerald-50/20 to-medical-50/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div ref={ref} className={`max-w-3xl mx-auto text-center mb-20 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 mb-6">
            <Heart className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-[13px] font-semibold text-emerald-700 tracking-wide uppercase">
              Impact
            </span>
          </div>
          <h2 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold text-gray-900 leading-[1.1] tracking-tight">
            Measurable outcomes,
            <br />
            <span className="gradient-text">meaningful impact.</span>
          </h2>
          <p className="mt-6 text-[18px] text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Our pilot programs demonstrate that AI-assisted screening can dramatically improve
            early detection and reduce preventable amputations.
          </p>
        </div>

        {/* Impact Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {impactStats.map((stat, i) => (
            <div
              key={stat.label}
              className={`group text-center p-8 rounded-3xl bg-white border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 0.12}s`, opacity: isInView ? undefined : 0 }}
            >
              <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-5 shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                <stat.icon className="w-6 h-6 text-white" strokeWidth={2} />
              </div>
              <p className="text-[42px] font-extrabold text-gray-900 leading-none tracking-tight">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} isInView={isInView} />
              </p>
              <p className="mt-2 text-[16px] font-semibold text-gray-700">
                {stat.label}
              </p>
              <p className="mt-1 text-[13px] text-gray-400">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div ref={ref2} className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`relative p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 ${
                isInView2 ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 0.15}s`, opacity: isInView2 ? undefined : 0 }}
            >
              {/* Quote mark */}
              <div className="absolute top-6 right-8 text-[80px] font-serif text-gray-100 leading-none select-none">"</div>

              <div className="relative">
                <p className="text-[17px] text-gray-600 leading-relaxed italic">
                  "{t.quote}"
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-medical-500 to-emerald-500 flex items-center justify-center text-white font-bold text-[14px] shadow-lg">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-gray-900">{t.name}</p>
                    <p className="text-[13px] text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
