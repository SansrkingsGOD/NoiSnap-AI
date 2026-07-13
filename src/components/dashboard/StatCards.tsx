import { Users, CalendarCheck, AlertTriangle, TrendingUp, TrendingDown, Activity, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StatCardData {
  title: string;
  value: number;
  change: number;
  changeLabel: string;
  icon: typeof Users;
  gradient: string;
  trend: 'up' | 'down';
}

const stats: StatCardData[] = [
  { title: 'Total Patients', value: 288, change: 12, changeLabel: 'from last month', icon: Users, gradient: 'from-medical-500 to-medical-600', trend: 'up' },
  { title: 'Active Follow-ups', value: 47, change: 8, changeLabel: 'this week', icon: CalendarCheck, gradient: 'from-emerald-500 to-emerald-600', trend: 'up' },
  { title: 'High Risk Cases', value: 14, change: -3, changeLabel: 'from last week', icon: AlertTriangle, gradient: 'from-rose-500 to-rose-600', trend: 'down' },
  { title: 'Referrals Today', value: 5, change: 2, changeLabel: 'vs yesterday', icon: Activity, gradient: 'from-violet-500 to-violet-600', trend: 'up' },
];

function AnimatedNumber({ target }: { target: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let cur = 0;
    const inc = target / 30;
    const timer = setInterval(() => {
      cur += inc;
      if (cur >= target) { setVal(target); clearInterval(timer); }
      else setVal(Math.floor(cur));
    }, 28);
    return () => clearInterval(timer);
  }, [target]);
  return <>{val}</>;
}

export default function StatCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
      {stats.map((stat, i) => (
        <div
          key={stat.title}
          className="group relative p-5 lg:p-6 rounded-[20px] bg-white border border-gray-100 hover:border-gray-200 shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-0.5 animate-fade-in-up"
          style={{ animationDelay: `${i * 0.08}s` }}
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`w-10 h-10 rounded-[12px] bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.12)] group-hover:scale-105 transition-transform duration-300`}>
              <stat.icon className="w-[18px] h-[18px] text-white" strokeWidth={2} />
            </div>
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-semibold tracking-tight ${
              (stat.trend === 'up' && stat.title !== 'High Risk Cases') || (stat.trend === 'down' && stat.title === 'High Risk Cases')
                ? 'text-emerald-700 bg-emerald-50 border border-emerald-100'
                : 'text-amber-700 bg-amber-50 border border-amber-100'
            }`}>
              {stat.trend === 'up' ? <TrendingUp className="w-3 h-3" strokeWidth={2} /> : <TrendingDown className="w-3 h-3" strokeWidth={2} />}
              {stat.change > 0 ? '+' : ''}{stat.change}
            </div>
          </div>

          <p className="text-[34px] font-extrabold text-gray-900 leading-none tracking-tight">
            <AnimatedNumber target={stat.value} />
          </p>
          <p className="mt-1.5 text-[13.5px] font-medium text-gray-600 tracking-tight">{stat.title}</p>
          <p className="mt-0.5 text-[12px] text-gray-400">{stat.changeLabel}</p>

          <div className={`absolute bottom-0 left-5 right-5 h-[3px] rounded-full bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-100 transition-all duration-300`} />
          <ArrowUpRight className="absolute top-5 right-5 w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 group-hover:text-gray-500 transition-all duration-300" strokeWidth={1.8} />
        </div>
      ))}
    </div>
  );
}
