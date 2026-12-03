import { useState } from 'react';
import {
  BookOpen, Zap, Monitor, Award, Target, Star,
  Trophy, Flame, Clock, CheckCircle2, Lock,
} from 'lucide-react';

const achievements = [
  // Learning
  {
    id: 'first-lesson',
    category: 'Learning',
    icon: BookOpen,
    title: 'First Steps',
    description: 'Complete your first lesson',
    earned: true,
    earnedDate: '2024-11-28',
  },
  {
    id: 'module-master',
    category: 'Learning',
    icon: CheckCircle2,
    title: 'Module Master',
    description: 'Complete an entire module',
    earned: false,
    requirement: 'Complete all units in one module',
  },
  {
    id: 'five-lessons',
    category: 'Learning',
    icon: Target,
    title: 'Dedicated Learner',
    description: 'Complete 5 lessons',
    earned: true,
    earnedDate: '2024-12-01',
  },
  {
    id: 'streak-7',
    category: 'Learning',
    icon: Flame,
    title: 'Week Warrior',
    description: 'Maintain a 7-day learning streak',
    earned: false,
    requirement: 'Log in and learn 7 consecutive days',
  },
  // Simulation
  {
    id: 'first-sim',
    category: 'Simulation',
    icon: Monitor,
    title: 'Virtual Apprentice',
    description: 'Complete your first simulation',
    earned: true,
    earnedDate: '2024-11-30',
  },
  {
    id: 'circuit-pro',
    category: 'Simulation',
    icon: Zap,
    title: 'Circuit Pro',
    description: 'Score 90%+ on a circuit simulation',
    earned: false,
    requirement: 'Score 90% or higher on any circuit simulation',
  },
  {
    id: 'three-sims',
    category: 'Simulation',
    icon: Star,
    title: 'Simulation Explorer',
    description: 'Complete 3 different simulations',
    earned: true,
    earnedDate: '2024-12-02',
  },
  {
    id: 'zero-errors',
    category: 'Simulation',
    icon: Award,
    title: 'Flawless',
    description: 'Complete a simulation with zero errors',
    earned: false,
    requirement: 'Finish any simulation without making errors',
  },
  // Assessment
  {
    id: 'first-quiz',
    category: 'Assessment',
    icon: Trophy,
    title: 'Quiz Starter',
    description: 'Complete your first assessment',
    earned: true,
    earnedDate: '2024-11-29',
  },
  {
    id: 'perfect-score',
    category: 'Assessment',
    icon: Star,
    title: 'Perfect Score',
    description: 'Score 100% on any assessment',
    earned: false,
    requirement: 'Achieve a perfect score on any quiz',
  },
  {
    id: 'quick-learner',
    category: 'Assessment',
    icon: Clock,
    title: 'Quick Learner',
    description: 'Pass an assessment on the first attempt',
    earned: false,
    requirement: 'Pass any assessment without retrying',
  },
  {
    id: 'ten-hours',
    category: 'Assessment',
    icon: Award,
    title: 'Time Invested',
    description: 'Spend 10 hours learning',
    earned: true,
    earnedDate: '2024-12-02',
  },
];

const categories = ['All', 'Learning', 'Simulation', 'Assessment'];

export default function AchievementsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? achievements
    : achievements.filter((a) => a.category === activeCategory);

  const earnedCount = achievements.filter((a) => a.earned).length;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-navy-900">Achievements</h1>
        <p className="text-navy-500 mt-1">
          {earnedCount} of {achievements.length} badges earned — keep going!
        </p>
      </div>

      {/* progress */}
      <div className="card p-5 mb-6">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-navy-600 font-medium">Achievement Progress</span>
          <span className="font-bold text-navy-900">{earnedCount}/{achievements.length}</span>
        </div>
        <div className="w-full h-3 bg-navy-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-accent-500 to-accent-400 rounded-full transition-all duration-500"
            style={{ width: `${(earnedCount / achievements.length) * 100}%` }}
          />
        </div>
      </div>

      {/* category tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActiveCategory(c)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeCategory === c
                ? 'bg-electric-500 text-white'
                : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* achievement grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((a) => {
          const Icon = a.icon;
          return (
            <div
              key={a.id}
              className={`card p-5 text-center transition-all ${
                a.earned ? 'border-accent-200 bg-white' : 'opacity-60 grayscale'
              }`}
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mx-auto ${
                a.earned ? 'bg-accent-50 text-accent-500' : 'bg-navy-100 text-navy-400'
              }`}>
                {a.earned ? <Icon className="w-7 h-7" /> : <Lock className="w-6 h-6" />}
              </div>

              <h3 className="mt-3 font-display font-bold text-navy-900">{a.title}</h3>
              <p className="text-sm text-navy-500 mt-1">{a.description}</p>

              {a.earned ? (
                <p className="text-xs text-success-500 mt-3 font-medium">
                  Earned {new Date(a.earnedDate).toLocaleDateString()}
                </p>
              ) : (
                <p className="text-xs text-navy-400 mt-3">{a.requirement}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
