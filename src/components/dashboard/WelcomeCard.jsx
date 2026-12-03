import { ArrowRight, Flame, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/useAuthStore';

export default function WelcomeCard() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const firstName = user?.name?.split(' ')[0] || 'Learner';

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="gradient-navy rounded-2xl p-6 md:p-8 text-white relative overflow-hidden">
      {/* decorative circles */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full" />
      <div className="absolute bottom-0 right-20 w-24 h-24 bg-electric-500/20 rounded-full" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold">
            {greeting}, {firstName} 👋
          </h2>
          <p className="mt-1 text-navy-200 max-w-lg">
            Keep the momentum going — every lesson brings you closer to mastering
            your craft.
          </p>

          <div className="flex items-center gap-4 mt-4">
            <span className="inline-flex items-center gap-1.5 text-sm bg-white/10 rounded-full px-3 py-1">
              <Flame className="w-4 h-4 text-accent-400" />
              <span className="font-medium">5-day streak</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm bg-white/10 rounded-full px-3 py-1">
              <BookOpen className="w-4 h-4 text-electric-300" />
              <span className="font-medium">3 lessons this week</span>
            </span>
          </div>
        </div>

        <button
          onClick={() => navigate('/dashboard/courses')}
          className="btn-accent self-start md:self-center flex items-center gap-2 whitespace-nowrap"
        >
          Continue Learning
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
