import { CalendarDays, Target } from 'lucide-react';

const weeklyHours = [
  { day: 'Mon', hours: 1.5 },
  { day: 'Tue', hours: 2 },
  { day: 'Wed', hours: 0.5 },
  { day: 'Thu', hours: 1 },
  { day: 'Fri', hours: 2.5 },
  { day: 'Sat', hours: 3 },
  { day: 'Sun', hours: 1 },
];

const maxHour = Math.max(...weeklyHours.map((d) => d.hours));

const upcomingTasks = [
  { label: 'Complete: Personal Protective Equipment', due: 'Today' },
  { label: 'Quiz: Safety Knowledge Check', due: 'Tomorrow' },
  { label: 'Simulation: Identify Electrical Tools', due: 'In 3 days' },
];

function CircularProgress({ value, size = 120, stroke = 10 }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-navy-100"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="text-electric-500 transition-all duration-700"
        />
      </svg>
      <span className="absolute text-xl font-display font-bold text-navy-900">{value}%</span>
    </div>
  );
}

export default function ProgressOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Overall progress */}
      <div className="card p-5 flex flex-col items-center justify-center text-center">
        <CircularProgress value={15} />
        <p className="mt-3 font-semibold text-navy-900">Overall Progress</p>
        <p className="text-xs text-navy-500 mt-0.5">Electrical Installation</p>
      </div>

      {/* Weekly hours */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <CalendarDays className="w-4 h-4 text-navy-500" />
          <h4 className="text-sm font-semibold text-navy-900">This Week</h4>
        </div>

        <div className="flex items-end gap-2 h-28">
          {weeklyHours.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex flex-col justify-end" style={{ height: '80px' }}>
                <div
                  className="w-full bg-electric-500 rounded-t-md min-h-[4px] transition-all duration-500"
                  style={{ height: `${(d.hours / maxHour) * 100}%` }}
                />
              </div>
              <span className="text-[10px] text-navy-500">{d.day}</span>
            </div>
          ))}
        </div>

        <p className="text-xs text-navy-500 mt-3 text-center">
          <span className="font-semibold text-navy-700">11.5 hours</span> this week
        </p>
      </div>

      {/* Upcoming tasks */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-4 h-4 text-navy-500" />
          <h4 className="text-sm font-semibold text-navy-900">Upcoming</h4>
        </div>

        <div className="space-y-3">
          {upcomingTasks.map((t, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-electric-500 flex-shrink-0" />
              <div>
                <p className="text-sm text-navy-800">{t.label}</p>
                <p className="text-xs text-navy-400">{t.due}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
