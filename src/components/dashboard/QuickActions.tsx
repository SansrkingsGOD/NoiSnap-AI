import {
  Camera,
  Brain,
  GitBranch,
  Clock,
  FileText,
  UserPlus,
  ArrowRight,
} from 'lucide-react';

interface QuickActionsProps {
  onRecordVisit?: () => void;
  onAIAnalysis?: () => void;
  onTimeline?: () => void;
  onReferral?: () => void;
}

const actionsDef = [
  {
    id: 'record',
    icon: Camera,
    title: 'Record New Visit',
    description: 'Capture foot images and record screening data for a patient visit.',
    gradient: 'from-medical-500 to-medical-600',
    hoverBg: 'hover:bg-medical-50/50',
    accentBorder: 'group-hover:border-medical-200',
  },
  {
    id: 'ai',
    icon: Brain,
    title: 'AI Analysis',
    description: 'Run AI-powered analysis on captured images for risk assessment.',
    gradient: 'from-emerald-500 to-emerald-600',
    hoverBg: 'hover:bg-emerald-50/50',
    accentBorder: 'group-hover:border-emerald-200',
  },
  {
    id: 'timeline',
    icon: Clock,
    title: 'Patient Timeline',
    description: 'View longitudinal foot health data and track changes over time.',
    gradient: 'from-violet-500 to-violet-600',
    hoverBg: 'hover:bg-violet-50/50',
    accentBorder: 'group-hover:border-violet-200',
  },
  {
    id: 'referral',
    icon: GitBranch,
    title: 'Generate Referral',
    description: 'Create specialist referral with AI-annotated reports and severity grading.',
    gradient: 'from-rose-500 to-rose-600',
    hoverBg: 'hover:bg-rose-50/50',
    accentBorder: 'group-hover:border-rose-200',
  },
  {
    id: 'report',
    icon: FileText,
    title: 'Export Report',
    description: 'Generate structured PDF reports for patients or health programs.',
    gradient: 'from-amber-500 to-amber-600',
    hoverBg: 'hover:bg-amber-50/50',
    accentBorder: 'group-hover:border-amber-200',
  },
  {
    id: 'register',
    icon: UserPlus,
    title: 'Register Patient',
    description: 'Add a new patient to the monitoring program with baseline data.',
    gradient: 'from-sky-500 to-sky-600',
    hoverBg: 'hover:bg-sky-50/50',
    accentBorder: 'group-hover:border-sky-200',
  },
];

export default function QuickActions({ onRecordVisit, onAIAnalysis, onTimeline, onReferral }: QuickActionsProps) {
  const actions = actionsDef.map((a) => ({
    ...a,
    onClick:
      a.id === 'record' ? onRecordVisit :
      a.id === 'ai' ? onAIAnalysis :
      a.id === 'timeline' ? onTimeline :
      a.id === 'referral' ? onReferral :
      undefined,
  }));
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <h3 className="text-[17px] font-bold text-gray-900">Quick Actions</h3>
        <p className="text-[13px] text-gray-400 mt-0.5">Common workflows and tools</p>
      </div>

      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {actions.map((action) => (
          <button
            key={action.title}
            onClick={action.onClick}
            className={`group relative flex items-start gap-4 p-4 rounded-2xl border border-gray-100 ${action.accentBorder} ${action.hoverBg} transition-all duration-300 text-left hover:-translate-y-0.5 hover:shadow-md`}
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center shadow-sm flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}>
              <action.icon className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-[14px] font-semibold text-gray-900 group-hover:text-gray-900">{action.title}</p>
                <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-500 transition-all group-hover:translate-x-0.5" />
              </div>
              <p className="text-[12px] text-gray-400 leading-relaxed mt-0.5 pr-4">{action.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
