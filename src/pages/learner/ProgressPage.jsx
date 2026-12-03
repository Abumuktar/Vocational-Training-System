import { TrendingUp, Clock, BookOpen, Award, Zap, Calendar } from 'lucide-react';
import { ELECTRICAL_COURSE } from '../../data/courses';

const moduleProgress = ELECTRICAL_COURSE.modules.map((m, i) => ({
  name: m.title,
  progress: i === 0 ? 60 : i === 1 ? 20 : 0,
}));

const weeklyData = [
  { week: 'Week 1', hours: 4.5 },
  { week: 'Week 2', hours: 6 },
  { week: 'Week 3', hours: 3 },
  { week: 'Week 4', hours: 7.5 },
];
const maxWeek = Math.max(...weeklyData.map((w) => w.hours));

const competencies = [
  { label: 'Safety', value: 70 },
  { label: 'Tools', value: 40 },
  { label: 'Theory', value: 30 },
  { label: 'Wiring', value: 10 },
  { label: 'Diagnosis', value: 5 },
  { label: 'Installation', value: 15 },
];

// Simple streak calendar — last 28 days
const streakDays = Array.from({ length: 28 }, (_, i) => {
  const active = [0, 1, 2, 4, 5, 7, 8, 9, 11, 12, 14, 15, 16, 18, 19, 21, 22, 23, 24, 25, 26, 27].includes(i);
  return active;
});

function CircularProgress({ value, size = 140, stroke = 12 }) {
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (value / 100) * circ;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="currentColor"
          strokeWidth={stroke} className="text-navy-100" />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="currentColor"
          strokeWidth={stroke} strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round" className="text-electric-500 transition-all duration-700" />
      </svg>
      <div className="absolute text-center">
        <span className="text-2xl font-display font-bold text-navy-900">{value}%</span>
        <p className="text-xs text-navy-500">Complete</p>
      </div>
    </div>
  );
}

export default function ProgressPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-navy-900">Learning Progress</h1>
        <p className="text-navy-500 mt-1">Track your learning journey and skill development.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: TrendingUp, label: 'Overall', value: '15%', color: 'electric' },
          { icon: Clock, label: 'Total Hours', value: '12h', color: 'accent' },
          { icon: BookOpen, label: 'Units Done', value: '8', color: 'success' },
          { icon: Award, label: 'Badges', value: '5', color: 'navy' },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="card p-4 text-center">
              <Icon className={`w-5 h-5 mx-auto text-${s.color}-500`} />
              <p className="text-xl font-display font-bold text-navy-900 mt-2">{s.value}</p>
              <p className="text-xs text-navy-500">{s.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overall + Module progress */}
        <div className="lg:col-span-2 space-y-6">
          {/* Module progress bars */}
          <div className="card p-6">
            <h2 className="font-display font-bold text-navy-900 mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-electric-500" /> Module Progress
            </h2>
            <div className="space-y-4">
              {moduleProgress.map((m) => (
                <div key={m.name}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-navy-700 font-medium truncate pr-4">{m.name}</span>
                    <span className="text-navy-500 flex-shrink-0">{m.progress}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-navy-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        m.progress > 0 ? 'bg-electric-500' : 'bg-navy-200'
                      }`}
                      style={{ width: `${Math.max(m.progress, 2)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly hours chart */}
          <div className="card p-6">
            <h2 className="font-display font-bold text-navy-900 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent-500" /> Weekly Learning Hours
            </h2>
            <div className="flex items-end gap-4 h-40">
              {weeklyData.map((w) => (
                <div key={w.week} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs font-medium text-navy-700">{w.hours}h</span>
                  <div className="w-full flex flex-col justify-end" style={{ height: '100px' }}>
                    <div
                      className="w-full bg-gradient-to-t from-electric-500 to-electric-400 rounded-t-lg min-h-[4px] transition-all duration-500"
                      style={{ height: `${(w.hours / maxWeek) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-navy-500">{w.week}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Circular progress */}
          <div className="card p-6 flex flex-col items-center">
            <CircularProgress value={15} />
            <p className="mt-3 font-semibold text-navy-900">Electrical Installation</p>
            <p className="text-xs text-navy-500">1 of 9 modules in progress</p>
          </div>

          {/* Competency radar (simplified bar view) */}
          <div className="card p-6">
            <h3 className="font-display font-bold text-navy-900 mb-4">Competency Areas</h3>
            <div className="space-y-3">
              {competencies.map((c) => (
                <div key={c.label}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-navy-600">{c.label}</span>
                    <span className="text-navy-500">{c.value}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-navy-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent-500 rounded-full transition-all"
                      style={{ width: `${Math.max(c.value, 3)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Learning streak */}
          <div className="card p-6">
            <h3 className="font-display font-bold text-navy-900 mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-success-500" /> Learning Streak
            </h3>
            <div className="grid grid-cols-7 gap-1.5">
              {streakDays.map((active, i) => (
                <div
                  key={i}
                  className={`w-full aspect-square rounded-sm ${
                    active ? 'bg-success-400' : 'bg-navy-100'
                  }`}
                  title={active ? 'Active' : 'Inactive'}
                />
              ))}
            </div>
            <p className="text-xs text-navy-500 mt-2 text-center">Last 28 days — 5-day current streak 🔥</p>
          </div>
        </div>
      </div>
    </div>
  );
}
