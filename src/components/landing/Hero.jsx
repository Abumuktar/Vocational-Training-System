import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Play,
  Zap,
  CircuitBoard,
  Lightbulb,
  ShieldCheck,
  Cpu,
  Wrench,
  Sparkles,
  Users,
  BookOpen,
} from 'lucide-react';

const avatars = [
  {
    initials: 'AO',
    bg: 'from-electric-400 to-electric-600',
    icon: Wrench,
    pos: 'top-16 right-[14%] lg:top-24 lg:right-[16%]',
    size: 'w-[72px] h-[72px] lg:w-[88px] lg:h-[88px]',
    delay: '0s',
  },
  {
    initials: 'FK',
    bg: 'from-accent-400 to-accent-600',
    icon: Lightbulb,
    pos: 'top-36 right-[2%] lg:top-44 lg:right-[5%]',
    size: 'w-14 h-14 lg:w-[68px] lg:h-[68px]',
    delay: '0.6s',
  },
  {
    initials: 'BM',
    bg: 'from-success-400 to-success-600',
    icon: ShieldCheck,
    pos: 'bottom-28 right-[10%] lg:bottom-36 lg:right-[13%]',
    size: 'w-16 h-16 lg:w-[76px] lg:h-[76px]',
    delay: '1.2s',
  },
  {
    initials: 'SA',
    bg: 'from-purple-400 to-purple-600',
    icon: Cpu,
    pos: 'top-20 left-[4%] lg:top-28 lg:left-[7%]',
    size: 'w-[60px] h-[60px] lg:w-[72px] lg:h-[72px]',
    delay: '0.3s',
  },
  {
    initials: 'JE',
    bg: 'from-rose-400 to-rose-600',
    icon: CircuitBoard,
    pos: 'bottom-24 left-[3%] lg:bottom-32 lg:left-[6%]',
    size: 'w-[68px] h-[68px] lg:w-[84px] lg:h-[84px]',
    delay: '0.9s',
  },
];

const stats = [
  { icon: BookOpen, value: '10+', label: 'Disciplines' },
  { icon: Sparkles, value: '50+', label: 'Simulations' },
  { icon: Users, value: '1K+', label: 'Learners' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] min-h-screen flex items-center">
      {/* Background — subtle dot grid fading toward center */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.3]"
          style={{
            backgroundImage: 'radial-gradient(circle, #94a3b8 0.8px, transparent 0.8px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC] via-transparent to-[#F8FAFC]" />
      </div>

      {/* Soft gradient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 right-[10%] w-[500px] h-[500px] rounded-full bg-electric-500/[0.04] blur-[100px]" />
        <div className="absolute -bottom-40 left-[5%] w-[400px] h-[400px] rounded-full bg-accent-500/[0.05] blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-electric-500/[0.03] blur-[120px]" />
      </div>

      {/* Floating avatars */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block" aria-hidden="true">
        {avatars.map(({ initials, bg, icon: Icon, pos, size, delay }) => (
          <div
            key={initials}
            className={`absolute ${pos}`}
            style={{ animation: `heroFloat 7s ease-in-out ${delay} infinite` }}
          >
            <div className="relative group">
              <div className={`${size} rounded-full bg-gradient-to-br ${bg} flex items-center justify-center shadow-2xl ring-[3px] ring-white`}>
                <span className="font-display font-bold text-white text-sm lg:text-base tracking-wide drop-shadow-sm">
                  {initials}
                </span>
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-7 h-7 lg:w-8 lg:h-8 bg-white rounded-full flex items-center justify-center shadow-lg ring-1 ring-navy-100">
                <Icon className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-navy-600" strokeWidth={2} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="hero-entrance inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-navy-100 shadow-sm mb-8" style={{ animationDelay: '0.1s' }}>
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-electric-500 to-electric-600 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-sm font-medium text-navy-600">
              Electrical Installation — <span className="font-semibold text-electric-600">Now Live</span>
            </span>
          </div>

          {/* Headline */}
          <h1 className="hero-entrance font-display text-[2.75rem] sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-[-0.02em] leading-[1.08] text-navy-900" style={{ animationDelay: '0.2s' }}>
            Master Real{' '}
            <span className="relative">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-electric-500 to-electric-600">Skills</span>
              <svg className="absolute -bottom-1.5 left-0 w-full h-2.5" viewBox="0 0 200 10" preserveAspectRatio="none">
                <path d="M0 8c50-8 100-8 150-3s30 5 50-1" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" opacity="0.2" />
              </svg>
            </span>
            ,<br className="sm:hidden" />
            {' '}Virtually
          </h1>

          {/* Description */}
          <p className="hero-entrance mt-7 text-lg sm:text-xl text-navy-500 leading-relaxed max-w-2xl mx-auto" style={{ animationDelay: '0.35s' }}>
            Build practical vocational competencies through interactive simulations,
            AI&#8209;powered guidance and competency&#8209;based assessments — all
            from your device.
          </p>

          {/* CTAs */}
          <div className="hero-entrance mt-10 flex flex-col sm:flex-row gap-3.5 justify-center" style={{ animationDelay: '0.5s' }}>
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-navy-900 text-white font-semibold text-base shadow-xl shadow-navy-900/15 hover:bg-navy-800 hover:shadow-2xl hover:shadow-navy-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/explore"
              className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-white border border-navy-200 text-navy-700 font-semibold text-base shadow-sm hover:shadow-md hover:border-navy-300 active:scale-[0.98] transition-all duration-200"
            >
              <Play className="w-5 h-5 text-electric-500 group-hover:scale-110 transition-transform duration-200" />
              Explore Skills
            </Link>
          </div>

          {/* Stats */}
          <div className="hero-entrance mt-14 flex items-center justify-center gap-6 sm:gap-8 flex-wrap text-sm text-navy-400" style={{ animationDelay: '0.65s' }}>
            {stats.map(({ icon: Icon, value, label }, i) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white border border-navy-100 shadow-sm flex items-center justify-center">
                  <Icon className="w-4 h-4 text-electric-500" strokeWidth={2} />
                </div>
                <div className="text-left">
                  <p className="text-base font-bold text-navy-900 leading-tight">{value}</p>
                  <p className="text-xs text-navy-400 leading-tight">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(-6px) rotate(-1deg); }
        }
        @keyframes heroEntrance {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-entrance {
          opacity: 0;
          animation: heroEntrance 0.7s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }
      `}</style>
    </section>
  );
}
