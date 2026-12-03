import { useState, useEffect } from 'react';
import { Star, Clock, MousePointerClick, AlertTriangle, Trophy, TrendingUp } from 'lucide-react';

function AnimatedCounter({ value, suffix = '' }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const duration = 600;
    const start = display;
    const diff = value - start;
    if (diff === 0) return;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + diff * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

function StarRating({ rating, max = 5 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          size={14}
          className={
            i < rating
              ? 'text-accent-500 fill-accent-500'
              : i < Math.ceil(rating) && rating % 1 > 0
              ? 'text-accent-500 fill-accent-200'
              : 'text-navy-200'
          }
        />
      ))}
    </div>
  );
}

export default function PerformancePanel({
  score = 0,
  startTime,
  actions = 0,
  errors = 0,
  maxScore = 100,
}) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!startTime) return;
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;
  const rating = score >= 90 ? 5 : score >= 75 ? 4 : score >= 60 ? 3 : score >= 40 ? 2 : score > 0 ? 1 : 0;

  const stats = [
    {
      icon: Trophy,
      label: 'Score',
      value: <AnimatedCounter value={score} suffix="%" />,
      color: score >= 70 ? 'text-success-500' : score >= 40 ? 'text-accent-500' : 'text-navy-500',
      bgColor: score >= 70 ? 'bg-success-50' : score >= 40 ? 'bg-accent-50' : 'bg-navy-50',
    },
    {
      icon: Clock,
      label: 'Time',
      value: `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`,
      color: 'text-electric-500',
      bgColor: 'bg-electric-50',
    },
    {
      icon: MousePointerClick,
      label: 'Actions',
      value: <AnimatedCounter value={actions} />,
      color: 'text-navy-600',
      bgColor: 'bg-navy-50',
    },
    {
      icon: AlertTriangle,
      label: 'Errors',
      value: <AnimatedCounter value={errors} />,
      color: errors > 0 ? 'text-red-500' : 'text-success-500',
      bgColor: errors > 0 ? 'bg-red-50' : 'bg-success-50',
    },
  ];

  return (
    <div className="bg-white border-t border-navy-100 px-4 py-2.5">
      <div className="flex items-center justify-between gap-4">
        {/* Stats */}
        <div className="flex items-center gap-3 overflow-x-auto">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-center gap-2 flex-shrink-0">
                <div className={`p-1.5 rounded-md ${stat.bgColor}`}>
                  <Icon size={14} className={stat.color} />
                </div>
                <div>
                  <p className="text-[10px] text-navy-400 leading-none">{stat.label}</p>
                  <p className={`text-sm font-bold leading-tight ${stat.color}`}>{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rating */}
        <div className="flex-shrink-0 flex items-center gap-2">
          <div className="hidden sm:block">
            <p className="text-[10px] text-navy-400 text-right leading-none mb-0.5">Rating</p>
            <StarRating rating={rating} />
          </div>

          {/* Score bar */}
          <div className="hidden md:flex items-center gap-2 pl-3 border-l border-navy-200">
            <div className="w-24 h-2 bg-navy-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  score >= 70 ? 'bg-success-500' : score >= 40 ? 'bg-accent-500' : 'bg-navy-400'
                }`}
                style={{ width: `${(score / maxScore) * 100}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-navy-600">{score}/{maxScore}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
