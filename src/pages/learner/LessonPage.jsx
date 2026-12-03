import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ChevronLeft, PlayCircle, ChevronRight, CheckCircle2,
  BookOpen, Monitor, HelpCircle, Activity, Clock, MessageCircle,
} from 'lucide-react';
import { ELECTRICAL_COURSE } from '../../data/courses';

const unitIcons = { lesson: PlayCircle, simulation: Monitor, quiz: HelpCircle, activity: Activity };

export default function LessonPage() {
  const { courseId, moduleId, unitId } = useParams();
  const navigate = useNavigate();

  const course = ELECTRICAL_COURSE;
  const mod = course.modules.find((m) => m.id === moduleId);
  const unitIndex = mod?.units.findIndex((u) => u.id === unitId) ?? -1;
  const unit = mod?.units[unitIndex];
  const prevUnit = mod?.units[unitIndex - 1];
  const nextUnit = mod?.units[unitIndex + 1];

  if (!mod || !unit) {
    return (
      <div className="text-center py-16">
        <p className="text-navy-500">Lesson not found.</p>
        <button onClick={() => navigate(-1)} className="btn-primary mt-4">Go Back</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Main area */}
      <div className="flex-1 min-w-0">
        {/* breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-navy-500 mb-4 flex-wrap">
          <Link
            to={`/dashboard/module/${courseId}/${moduleId}`}
            className="hover:text-electric-500 transition-colors inline-flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" /> {mod.title}
          </Link>
          <span>/</span>
          <span className="text-navy-900 font-medium truncate">{unit.title}</span>
        </div>

        {/* Video player placeholder */}
        <div className="gradient-navy rounded-2xl aspect-video flex items-center justify-center relative overflow-hidden mb-6">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 bg-electric-500 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent-500 rounded-full blur-3xl" />
          </div>
          <button className="relative z-10 w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/30 transition group">
            <PlayCircle className="w-10 h-10 text-white group-hover:scale-110 transition-transform" />
          </button>
          <div className="absolute bottom-4 left-4 text-white/80 text-sm">
            <p className="font-medium">{unit.title}</p>
            <p className="text-xs text-white/60">{unit.duration}</p>
          </div>
        </div>

        {/* Lesson content */}
        <div className="card p-6">
          <h1 className="text-xl font-display font-bold text-navy-900 mb-4">{unit.title}</h1>

          <div className="prose prose-navy max-w-none text-navy-700 space-y-4">
            <p>
              In this lesson, you will learn the fundamentals of{' '}
              <strong>{unit.title.toLowerCase()}</strong> as part of the{' '}
              <em>{mod.title}</em> module in the Electrical Installation course.
            </p>

            <h3 className="text-navy-900 font-semibold mt-6">Key Learning Points</h3>
            <ul className="space-y-1.5 text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
                <span>Understand the core concepts and principles</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
                <span>Learn proper procedures and safety practices</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
                <span>Identify common tools and materials used</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
                <span>Apply knowledge through interactive exercises</span>
              </li>
            </ul>

            <div className="bg-electric-50 rounded-xl p-4 mt-6">
              <h4 className="text-electric-700 font-semibold flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Supplementary Material
              </h4>
              <p className="text-sm text-electric-600 mt-1">
                Additional reading materials and reference documents are available for download
                in the resources section below.
              </p>
            </div>

            <div className="bg-accent-50 rounded-xl p-4 mt-4">
              <h4 className="text-accent-700 font-semibold flex items-center gap-2">
                <MessageCircle className="w-4 h-4" /> AI Instructor Tip
              </h4>
              <p className="text-sm text-accent-600 mt-1">
                Take your time with this lesson. If you need help, click the AI Assistant
                button for contextual guidance and explanations.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          {prevUnit ? (
            <button
              onClick={() => navigate(`/dashboard/lesson/${courseId}/${moduleId}/${prevUnit.id}`)}
              className="btn-secondary text-sm inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
          ) : (
            <div />
          )}
          <button className="btn-primary text-sm">
            Mark as Complete
          </button>
          {nextUnit ? (
            <button
              onClick={() => {
                const path = nextUnit.type === 'simulation'
                  ? `/dashboard/simulation/${courseId}/${moduleId}/${nextUnit.id}`
                  : `/dashboard/lesson/${courseId}/${moduleId}/${nextUnit.id}`;
                navigate(path);
              }}
              className="btn-secondary text-sm inline-flex items-center gap-1"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>

      {/* Sidebar — module outline */}
      <div className="w-full lg:w-72 flex-shrink-0">
        <div className="card p-4 sticky top-6">
          <h3 className="font-display font-bold text-navy-900 mb-3 text-sm">{mod.title}</h3>
          <ul className="space-y-1">
            {mod.units.map((u) => {
              const UIcon = unitIcons[u.type] || PlayCircle;
              const isCurrent = u.id === unitId;
              return (
                <li key={u.id}>
                  <button
                    onClick={() => {
                      const p = u.type === 'simulation'
                        ? `/dashboard/simulation/${courseId}/${moduleId}/${u.id}`
                        : `/dashboard/lesson/${courseId}/${moduleId}/${u.id}`;
                      navigate(p);
                    }}
                    className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isCurrent
                        ? 'bg-electric-50 text-electric-600 font-medium'
                        : 'text-navy-600 hover:bg-navy-50'
                    }`}
                  >
                    <UIcon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate flex-1">{u.title}</span>
                    <span className="text-xs text-navy-400 flex-shrink-0 flex items-center gap-0.5">
                      <Clock className="w-3 h-3" /> {u.duration}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
