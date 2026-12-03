import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  PlayCircle, Monitor, HelpCircle, Activity,
  CheckCircle2, Lock, ChevronLeft, Clock, ArrowRight,
} from 'lucide-react';
import { ELECTRICAL_COURSE } from '../../data/courses';

const unitIcons = {
  lesson: PlayCircle,
  simulation: Monitor,
  quiz: HelpCircle,
  activity: Activity,
};

const unitColors = {
  lesson: 'text-electric-500 bg-electric-50',
  simulation: 'text-accent-500 bg-accent-50',
  quiz: 'text-success-500 bg-success-50',
  activity: 'text-navy-500 bg-navy-50',
};

export default function ModulePage() {
  const { courseId, moduleId } = useParams();
  const navigate = useNavigate();

  const course = ELECTRICAL_COURSE;
  const modIndex = course.modules.findIndex((m) => m.id === moduleId);
  const mod = course.modules[modIndex];
  const prevMod = course.modules[modIndex - 1];
  const nextMod = course.modules[modIndex + 1];

  if (!mod) {
    return (
      <div className="text-center py-16">
        <p className="text-navy-500">Module not found.</p>
        <button onClick={() => navigate(-1)} className="btn-primary mt-4">Go Back</button>
      </div>
    );
  }

  const isLocked = mod.status === 'locked';

  return (
    <div>
      {/* breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-navy-500 mb-6">
        <Link to={`/dashboard/course/${courseId}`} className="hover:text-electric-500 transition-colors inline-flex items-center gap-1">
          <ChevronLeft className="w-4 h-4" /> {course.title}
        </Link>
        <span>/</span>
        <span className="text-navy-900 font-medium">{mod.title}</span>
      </div>

      {/* header */}
      <div className="card p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-electric-500">
                Module {modIndex + 1} of {course.modules.length}
              </span>
              {isLocked && (
                <span className="inline-flex items-center gap-1 text-xs text-navy-400 bg-navy-100 rounded-full px-2 py-0.5">
                  <Lock className="w-3 h-3" /> Locked
                </span>
              )}
            </div>
            <h1 className="text-2xl font-display font-bold text-navy-900">{mod.title}</h1>
            <p className="text-navy-600 mt-1">{mod.description}</p>
          </div>

          <div className="flex items-center gap-4 text-sm text-navy-500">
            <span className="flex items-center gap-1"><Activity className="w-4 h-4" /> {mod.units.length} Units</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {mod.duration}</span>
          </div>
        </div>

        {/* progress bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-navy-500">Progress</span>
            <span className="font-semibold text-navy-700">{mod.progress}%</span>
          </div>
          <div className="w-full h-2 bg-navy-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-electric-500 rounded-full transition-all duration-500"
              style={{ width: `${mod.progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* units list */}
      <div className="space-y-3">
        {mod.units.map((unit, i) => {
          const UnitIcon = unitIcons[unit.type] || PlayCircle;
          const color = unitColors[unit.type] || unitColors.lesson;
          const completed = false; // mock — no units completed yet
          const isFirst = i === 0 && !isLocked;

          return (
            <button
              key={unit.id}
              disabled={isLocked && !isFirst}
              onClick={() => {
                if (unit.type === 'simulation') {
                  navigate(`/dashboard/simulation/${courseId}/${mod.id}/${unit.id}`);
                } else {
                  navigate(`/dashboard/lesson/${courseId}/${mod.id}/${unit.id}`);
                }
              }}
              className={`card w-full text-left p-4 flex items-center gap-4 transition-all ${
                isLocked
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:border-electric-300 hover:shadow-md cursor-pointer'
              }`}
            >
              <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0 ${
                completed ? 'bg-success-50 text-success-500' : color
              }`}>
                {completed ? <CheckCircle2 className="w-5 h-5" /> : <UnitIcon className="w-5 h-5" />}
              </span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-navy-900 truncate">{unit.title}</h3>
                  <span className="text-xs text-navy-400 capitalize bg-navy-50 rounded px-1.5 py-0.5 flex-shrink-0">
                    {unit.type}
                  </span>
                </div>
                <p className="text-xs text-navy-500 mt-0.5">{unit.duration}</p>
              </div>

              {!isLocked && (
                <ArrowRight className="w-4 h-4 text-navy-400 flex-shrink-0" />
              )}
              {isLocked && (
                <Lock className="w-4 h-4 text-navy-300 flex-shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* navigation between modules */}
      <div className="flex items-center justify-between mt-8">
        {prevMod ? (
          <button
            onClick={() => navigate(`/dashboard/module/${courseId}/${prevMod.id}`)}
            className="btn-secondary text-sm"
          >
            ← {prevMod.title}
          </button>
        ) : <div />}
        {nextMod ? (
          <button
            onClick={() => navigate(`/dashboard/module/${courseId}/${nextMod.id}`)}
            className="btn-secondary text-sm"
          >
            {nextMod.title} →
          </button>
        ) : <div />}
      </div>
    </div>
  );
}
