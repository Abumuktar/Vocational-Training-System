import { Link } from 'react-router-dom';
import { ArrowRight, Play, Zap, Wrench, Lightbulb, Shield, Cpu, Hammer } from 'lucide-react';

const floatingAvatars = [
  {
    initials: 'AO',
    bg: 'bg-electric-100',
    text: 'text-electric-700',
    icon: Wrench,
    iconBg: 'bg-electric-500',
    position: 'top-8 right-[12%] lg:top-16 lg:right-[15%]',
    size: 'w-16 h-16 lg:w-20 lg:h-20',
    delay: '0s',
  },
  {
    initials: 'FK',
    bg: 'bg-accent-100',
    text: 'text-accent-700',
    icon: Lightbulb,
    iconBg: 'bg-accent-500',
    position: 'top-28 right-[3%] lg:top-32 lg:right-[6%]',
    size: 'w-14 h-14 lg:w-16 lg:h-16',
    delay: '0.5s',
  },
  {
    initials: 'BM',
    bg: 'bg-success-100',
    text: 'text-success-700',
    icon: Shield,
    iconBg: 'bg-success-500',
    position: 'bottom-32 right-[8%] lg:bottom-40 lg:right-[12%]',
    size: 'w-12 h-12 lg:w-[72px] lg:h-[72px]',
    delay: '1s',
  },
  {
    initials: 'SA',
    bg: 'bg-purple-100',
    text: 'text-purple-700',
    icon: Cpu,
    iconBg: 'bg-purple-500',
    position: 'top-12 left-[5%] lg:top-20 lg:left-[8%]',
    size: 'w-14 h-14 lg:w-[68px] lg:h-[68px]',
    delay: '0.3s',
  },
  {
    initials: 'JE',
    bg: 'bg-rose-100',
    text: 'text-rose-700',
    icon: Hammer,
    iconBg: 'bg-rose-500',
    position: 'bottom-24 left-[2%] lg:bottom-36 lg:left-[6%]',
    size: 'w-16 h-16 lg:w-20 lg:h-20',
    delay: '0.7s',
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] min-h-[90vh] flex items-center">
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle, #cbd5e1 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Gradient mesh blob */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-electric-200/20 via-transparent to-accent-200/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Floating avatar circles */}
      <div className="absolute inset-0 pointer-events-none hidden md:block" aria-hidden="true">
        {floatingAvatars.map(({ initials, bg, text, icon: Icon, iconBg, position, size, delay }) => (
          <div
            key={initials}
            className={`absolute ${position}`}
            style={{ animation: `float 6s ease-in-out ${delay} infinite` }}
          >
            <div className="relative">
              <div
                className={`${size} ${bg} rounded-full flex items-center justify-center shadow-xl shadow-navy-900/8 ring-4 ring-white/80`}
              >
                <span className={`font-display font-bold text-sm lg:text-base ${text}`}>
                  {initials}
                </span>
              </div>
              <div
                className={`absolute -bottom-1 -right-1 w-7 h-7 lg:w-8 lg:h-8 ${iconBg} rounded-full flex items-center justify-center ring-2 ring-white shadow-md animate-badge-pulse`}
              >
                <Icon className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-white" />
              </div>
            </div>
          </div>
        ))}

        {/* Decorative cursor arrows */}
        <svg
          className="absolute top-24 right-[28%] w-6 h-6 text-electric-400 opacity-60"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M4 4l16 8-8 3-3 8z" />
        </svg>
        <svg
          className="absolute bottom-44 left-[22%] w-5 h-5 text-accent-400 opacity-50 rotate-45"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M4 4l16 8-8 3-3 8z" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-32 lg:py-40">
        <div className="max-w-3xl mx-auto text-center">
          {/* Pill badge */}
          <div
            className="animate-fade-slide-up inline-flex items-center gap-2 px-5 py-2 rounded-full bg-electric-50 border border-electric-100 mb-8"
            style={{ animationDelay: '0.1s' }}
          >
            <Zap className="w-4 h-4 text-electric-500" />
            <span className="text-sm font-semibold text-electric-600">
              SkillForge 1.0 — Electrical Installation Live
            </span>
          </div>

          {/* Headline */}
          <h1
            className="animate-fade-slide-up font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-navy-900"
            style={{ animationDelay: '0.2s' }}
          >
            Master Real{' '}
            <span className="relative inline-block">
              Skills
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-electric-500/30"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8c40-6 80-6 120-2s50 4 76-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            ,<br />
            Virtually
          </h1>

          {/* Subtext */}
          <p
            className="animate-fade-slide-up mt-8 text-lg sm:text-xl text-navy-500 leading-relaxed max-w-2xl mx-auto"
            style={{ animationDelay: '0.4s' }}
          >
            Acquire practical vocational competencies through interactive
            simulations, AI&#8209;powered guidance and competency&#8209;based
            assessments — all from your device.
          </p>

          {/* CTAs */}
          <div
            className="animate-fade-slide-up mt-10 flex flex-col sm:flex-row gap-4 justify-center"
            style={{ animationDelay: '0.6s' }}
          >
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-navy-900 text-white font-semibold text-base shadow-lg shadow-navy-900/20 hover:bg-navy-800 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] transition-all duration-200"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/explore"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-navy-200 text-navy-700 font-semibold text-base hover:border-navy-300 hover:bg-navy-50 transition-all duration-200"
            >
              <Play className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
              Explore Skills
            </Link>
          </div>

          {/* Trust strip */}
          <div
            className="animate-fade-slide-up mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-navy-400"
            style={{ animationDelay: '0.8s' }}
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success-500" />
              10+ Vocational Disciplines
            </span>
            <span className="hidden sm:inline text-navy-200">|</span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-electric-500" />
              50+ Interactive Simulations
            </span>
            <span className="hidden sm:inline text-navy-200">|</span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-500" />
              1,000+ Active Learners
            </span>
          </div>
        </div>
      </div>

      {/* Keyframe animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-slide-up {
          opacity: 0;
          animation: fadeSlideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes badgePulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.3); }
          50% { box-shadow: 0 0 0 4px rgba(37, 99, 235, 0); }
        }
        .animate-badge-pulse {
          animation: badgePulse 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
