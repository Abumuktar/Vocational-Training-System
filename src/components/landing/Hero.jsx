import { Link } from 'react-router-dom';
import { Play, ArrowRight, Zap, Monitor, Users } from 'lucide-react';

const stats = [
  { icon: Zap, value: '10+', label: 'Vocational Disciplines' },
  { icon: Monitor, value: '50+', label: 'Interactive Simulations' },
  { icon: Users, value: '1,000+', label: 'Active Learners' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden gradient-navy text-white">
      {/* Decorative background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <svg className="absolute -top-24 -right-24 w-[500px] h-[500px] opacity-[0.07]" viewBox="0 0 500 500">
          <circle cx="250" cy="250" r="250" fill="currentColor" />
        </svg>
        <svg className="absolute -bottom-32 -left-32 w-[600px] h-[600px] opacity-[0.05]" viewBox="0 0 600 600">
          <rect width="600" height="600" rx="80" fill="currentColor" />
        </svg>
        <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03]" viewBox="0 0 800 800">
          <polygon points="400,50 750,250 750,550 400,750 50,550 50,250" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="max-w-3xl mx-auto text-center lg:text-left lg:mx-0">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-6 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-success-400 animate-pulse" />
            Electrical Installation — Now Available
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-balance">
            Master Real Skills,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-400 to-accent-400">
              Virtually
            </span>
          </h1>

          {/* Subtext */}
          <p className="mt-6 text-lg sm:text-xl text-navy-200 leading-relaxed max-w-2xl">
            Acquire practical vocational competencies through interactive 2D&nbsp;and&nbsp;3D
            simulations, AI&#8209;powered guidance and competency&#8209;based assessments — all from
            your device.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              to="/register"
              className="btn-primary text-base px-8 py-4 shadow-lg shadow-electric-500/25"
            >
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/explore"
              className="btn-secondary !border-white/20 !text-white hover:!bg-white/10 hover:!border-white/40 text-base px-8 py-4"
            >
              <Play className="mr-2 w-5 h-5" />
              Explore Skills
            </Link>
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto lg:mx-0 lg:max-w-3xl">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-electric-500/20">
                <Icon className="w-6 h-6 text-electric-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-sm text-navy-300">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
