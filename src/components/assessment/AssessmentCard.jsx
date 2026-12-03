import { ClipboardCheck, Clock, BookOpen, ChevronRight, Lock, CheckCircle2, Play } from 'lucide-react';

const statusConfig = {
  'not-started': { label: 'Not Started', color: 'text-navy-400 bg-navy-50', icon: Play, btnLabel: 'Start Assessment' },
  'in-progress': { label: 'In Progress', color: 'text-accent-600 bg-accent-50', icon: Clock, btnLabel: 'Continue' },
  completed: { label: 'Completed', color: 'text-success-600 bg-success-50', icon: CheckCircle2, btnLabel: 'Review' },
  locked: { label: 'Locked', color: 'text-navy-300 bg-navy-50', icon: Lock, btnLabel: 'Locked' },
};

const typeConfig = {
  quiz: { label: 'Quiz', color: 'bg-electric-50 text-electric-600' },
  practical: { label: 'Practical', color: 'bg-accent-50 text-accent-600' },
};

export default function AssessmentCard({
  title,
  type = 'quiz',
  module,
  duration,
  status = 'not-started',
  score,
  totalQuestions,
  onAction,
}) {
  const sConf = statusConfig[status];
  const tConf = typeConfig[type] || typeConfig.quiz;
  const StatusIcon = sConf.icon;
  const isLocked = status === 'locked';

  return (
    <div
      className={`card p-4 transition-all duration-200 ${
        isLocked ? 'opacity-60' : 'hover:shadow-md hover:border-electric-200'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-electric-50">
            <ClipboardCheck size={18} className="text-electric-500" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-navy-900">{title}</h3>
            {module && (
              <p className="text-[11px] text-navy-400">{module}</p>
            )}
          </div>
        </div>
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${tConf.color}`}>
          {tConf.label}
        </span>
      </div>

      <div className="flex items-center gap-4 mb-3 text-xs text-navy-500">
        <span className="flex items-center gap-1">
          <Clock size={12} />
          {duration}
        </span>
        {totalQuestions && (
          <span className="flex items-center gap-1">
            <BookOpen size={12} />
            {totalQuestions} questions
          </span>
        )}
      </div>

      <div className="flex items-center justify-between">
        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium ${sConf.color}`}>
          <StatusIcon size={12} />
          {sConf.label}
          {status === 'completed' && score !== undefined && (
            <span className="ml-1 font-bold">{score}%</span>
          )}
        </span>

        <button
          onClick={onAction}
          disabled={isLocked}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            isLocked
              ? 'bg-navy-100 text-navy-300 cursor-not-allowed'
              : status === 'completed'
              ? 'bg-navy-100 text-navy-600 hover:bg-navy-200'
              : 'bg-electric-500 text-white hover:bg-electric-600'
          }`}
        >
          {sConf.btnLabel}
          {!isLocked && <ChevronRight size={12} />}
        </button>
      </div>
    </div>
  );
}
