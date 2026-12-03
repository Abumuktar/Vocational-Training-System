import { BookOpen, Monitor, Clock, Trophy, TrendingUp, TrendingDown } from 'lucide-react';

const stats = [
  { label: 'Courses Enrolled', value: 1, icon: BookOpen, trend: '+1 this month', up: true, color: 'electric' },
  { label: 'Simulations Completed', value: 3, icon: Monitor, trend: '+2 this week', up: true, color: 'accent' },
  { label: 'Hours Learned', value: 12, icon: Clock, trend: '+4.5 this week', up: true, color: 'success' },
  { label: 'Achievements Earned', value: 5, icon: Trophy, trend: '+1 this week', up: true, color: 'navy' },
];

const colorMap = {
  electric: 'bg-electric-50 text-electric-500',
  accent: 'bg-accent-50 text-accent-500',
  success: 'bg-success-50 text-success-500',
  navy: 'bg-navy-50 text-navy-600',
};

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s) => {
        const Icon = s.icon;
        return (
          <div key={s.label} className="card p-5">
            <div className="flex items-center justify-between">
              <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${colorMap[s.color]}`}>
                <Icon className="w-5 h-5" />
              </span>
              <span className="inline-flex items-center gap-0.5 text-xs font-medium text-success-500">
                {s.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              </span>
            </div>
            <p className="mt-4 text-2xl font-display font-bold text-navy-900">{s.value}</p>
            <p className="text-sm text-navy-500">{s.label}</p>
            <p className="mt-1 text-xs text-success-500">{s.trend}</p>
          </div>
        );
      })}
    </div>
  );
}
