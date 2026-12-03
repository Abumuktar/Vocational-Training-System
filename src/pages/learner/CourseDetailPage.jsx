import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Zap, BookOpen, Clock, Users, Star, ChevronDown, ChevronRight,
  PlayCircle, Monitor, HelpCircle, Activity, CheckCircle2, Lock,
  Target, Shield, ArrowRight, Award,
} from 'lucide-react';
import { ELECTRICAL_COURSE } from '../../data/courses';
import useCourseStore from '../../store/useCourseStore';

const unitIcons = {
  lesson: PlayCircle,
  simulation: Monitor,
  quiz: HelpCircle,
  activity: Activity,
};

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [openModules, setOpenModules] = useState(['mod-1']);
  const { enrollInCourse, isEnrolled } = useCourseStore();

  // For now, only electrical is available
  const course = ELECTRICAL_COURSE;
  const enrolled = isEnrolled(course.id);

  const toggleModule = (id) => {
    setOpenModules((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const handleEnrol = () => {
    enrollInCourse(course.id);
  };

  const totalUnits = course.modules.reduce((sum, m) => sum + m.units.length, 0);

  return (
    <div>
      {/* Hero banner */}
      <div className="gradient-navy rounded-2xl p-6 md:p-8 text-white relative overflow-hidden mb-8">
        <div className="absolute -top-16 -right-16 w-56 h-56 bg-electric-500/10 rounded-full" />
        <div className="absolute bottom-0 right-32 w-32 h-32 bg-accent-500/10 rounded-full" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-electric-500/20 text-electric-300">
              <Zap className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-electric-300">
              Vocational Course
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-display font-bold">{course.title}</h1>
          <p className="mt-2 text-navy-200 max-w-2xl">{course.description}</p>

          <div className="flex flex-wrap gap-4 mt-5 text-sm text-navy-300">
            <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> {course.modules.length} Modules</span>
            <span className="flex items-center gap-1.5"><Monitor className="w-4 h-4" /> {course.simulations.length} Simulations</span>
            <span className="flex items-center gap-1.5"><Activity className="w-4 h-4" /> {totalUnits} Units</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 12 Weeks</span>
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> 2,340 Learners</span>
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-accent-400 fill-accent-400" /> 4.8
            </span>
          </div>

          <div className="mt-6">
            {enrolled ? (
              <button
                onClick={() => navigate(`/dashboard/module/${course.id}/mod-1`)}
                className="btn-accent inline-flex items-center gap-2"
              >
                Continue Learning <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={handleEnrol} className="btn-accent inline-flex items-center gap-2">
                Enrol Now — It's Free <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Overview */}
          <section>
            <h2 className="text-xl font-display font-bold text-navy-900 mb-3">Course Overview</h2>
            <p className="text-navy-600 leading-relaxed">{course.overview}</p>
          </section>

          {/* Objectives */}
          <section>
            <h2 className="text-xl font-display font-bold text-navy-900 mb-3">Learning Objectives</h2>
            <ul className="space-y-2">
              {course.objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2 text-navy-700">
                  <Target className="w-4 h-4 text-electric-500 mt-0.5 flex-shrink-0" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Prerequisites */}
          <section>
            <h2 className="text-xl font-display font-bold text-navy-900 mb-3">Prerequisites</h2>
            <ul className="space-y-2">
              {course.prerequisites.map((p, i) => (
                <li key={i} className="flex items-start gap-2 text-navy-700">
                  <CheckCircle2 className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Modules accordion */}
          <section>
            <h2 className="text-xl font-display font-bold text-navy-900 mb-4">Course Modules</h2>
            <div className="space-y-3">
              {course.modules.map((mod, idx) => {
                const isOpen = openModules.includes(mod.id);
                const isLocked = mod.status === 'locked';
                return (
                  <div key={mod.id} className="card overflow-hidden">
                    <button
                      onClick={() => toggleModule(mod.id)}
                      className="w-full flex items-center gap-3 p-4 text-left hover:bg-navy-50/50 transition-colors"
                    >
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold flex-shrink-0 ${
                        isLocked ? 'bg-navy-100 text-navy-400' : 'bg-electric-50 text-electric-600'
                      }`}>
                        {idx + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className={`font-semibold truncate ${isLocked ? 'text-navy-400' : 'text-navy-900'}`}>
                            {mod.title}
                          </h3>
                          {isLocked && <Lock className="w-3.5 h-3.5 text-navy-400" />}
                        </div>
                        <p className="text-xs text-navy-500 mt-0.5">
                          {mod.lessons} units · {mod.duration} · Level {mod.level}
                        </p>
                      </div>
                      {isOpen ? (
                        <ChevronDown className="w-5 h-5 text-navy-400 flex-shrink-0" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-navy-400 flex-shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="border-t border-navy-100 bg-navy-50/30">
                        <p className="px-4 py-3 text-sm text-navy-600">{mod.description}</p>
                        <ul className="divide-y divide-navy-100">
                          {mod.units.map((unit) => {
                            const UnitIcon = unitIcons[unit.type] || PlayCircle;
                            return (
                              <li key={unit.id} className="flex items-center gap-3 px-4 py-3">
                                <UnitIcon className={`w-4 h-4 flex-shrink-0 ${
                                  isLocked ? 'text-navy-300' : 'text-electric-500'
                                }`} />
                                <span className={`flex-1 text-sm ${isLocked ? 'text-navy-400' : 'text-navy-700'}`}>
                                  {unit.title}
                                </span>
                                <span className="text-xs text-navy-400 flex-shrink-0">{unit.duration}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Enrol card */}
          <div className="card-elevated p-6 sticky top-6">
            <div className="text-center mb-4">
              <p className="text-3xl font-display font-bold text-navy-900">Free</p>
              <p className="text-sm text-navy-500">Start learning today</p>
            </div>

            {enrolled ? (
              <button
                onClick={() => navigate(`/dashboard/module/${course.id}/mod-1`)}
                className="btn-primary w-full"
              >
                Continue Learning
              </button>
            ) : (
              <button onClick={handleEnrol} className="btn-primary w-full">
                Enrol Now
              </button>
            )}

            <ul className="mt-5 space-y-2.5 text-sm text-navy-600">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success-500" /> 9 comprehensive modules</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success-500" /> 6 interactive simulations</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success-500" /> AI-powered guidance</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success-500" /> Competency assessments</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success-500" /> Digital certificate</li>
            </ul>
          </div>

          {/* Simulations */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-navy-900 mb-3 flex items-center gap-2">
              <Monitor className="w-5 h-5 text-electric-500" /> Simulations
            </h3>
            <ul className="space-y-2.5">
              {course.simulations.map((sim) => (
                <li key={sim.id} className="flex items-center gap-2 text-sm">
                  <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                    sim.type === '3D' ? 'bg-accent-500' : 'bg-electric-500'
                  }`} />
                  <span className="flex-1 text-navy-700">{sim.title}</span>
                  <span className="text-xs text-navy-400 bg-navy-50 rounded px-1.5 py-0.5">{sim.type}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructor placeholder */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-navy-900 mb-3 flex items-center gap-2">
              <Shield className="w-5 h-5 text-electric-500" /> Instructor
            </h3>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-navy-100 flex items-center justify-center text-navy-500 font-bold">
                AI
              </div>
              <div>
                <p className="font-semibold text-navy-900">AI Instructor</p>
                <p className="text-xs text-navy-500">Powered by SkillForge AI</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-navy-600">
              Get real-time guidance, contextual hints and instant feedback as you work
              through each module and simulation.
            </p>
          </div>

          {/* Certificate preview */}
          <div className="card p-5 text-center">
            <Award className="w-10 h-10 text-accent-500 mx-auto" />
            <h3 className="font-display font-bold text-navy-900 mt-2">Digital Certificate</h3>
            <p className="text-sm text-navy-500 mt-1">
              Earn a verifiable digital certificate upon completing all modules and assessments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
