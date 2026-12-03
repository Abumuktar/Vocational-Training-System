import {
  MonitorPlay,
  BrainCircuit,
  Target,
  Award,
  TrendingUp,
  BookOpen,
} from 'lucide-react';

const features = [
  {
    icon: MonitorPlay,
    title: 'Interactive Simulations',
    description:
      'Practice with realistic 2D and 3D simulations of tools, equipment and work environments — learn by doing, not just watching.',
    color: 'electric',
  },
  {
    icon: BrainCircuit,
    title: 'AI-Powered Guidance',
    description:
      'Receive intelligent, context-aware assistance as you work through practical exercises, with hints and feedback tailored to your progress.',
    color: 'accent',
  },
  {
    icon: Target,
    title: 'Competency-Based Learning',
    description:
      'Progress through clearly defined competency levels — Foundation, Intermediate, Advanced and Professional — at your own pace.',
    color: 'success',
  },
  {
    icon: Award,
    title: 'Digital Certificates',
    description:
      'Earn verifiable digital certificates as you demonstrate competency, building a portable record of your vocational skills.',
    color: 'electric',
  },
  {
    icon: TrendingUp,
    title: 'Progress Tracking',
    description:
      'Monitor your learning journey with detailed analytics — module completion, simulation scores and competency milestones.',
    color: 'accent',
  },
  {
    icon: BookOpen,
    title: 'Industry-Aligned Curriculum',
    description:
      'Study content built on National Occupational Standards and supplemented with up-to-date industry practices.',
    color: 'success',
  },
];

const colorMap = {
  electric: {
    bg: 'bg-electric-50',
    icon: 'text-electric-500',
    ring: 'ring-electric-100',
  },
  accent: {
    bg: 'bg-accent-50',
    icon: 'text-accent-500',
    ring: 'ring-accent-100',
  },
  success: {
    bg: 'bg-success-50',
    icon: 'text-success-500',
    ring: 'ring-success-100',
  },
};

export default function Features() {
  return (
    <section className="py-20 lg:py-28 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-electric-500 mb-3">
            Why SkillForge
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
            Everything You Need to Build Real Skills
          </h2>
          <p className="mt-4 text-lg text-navy-500 leading-relaxed">
            Go beyond video tutorials. Our platform puts real tools in your hands through
            simulations that teach the way workshops do.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map(({ icon: Icon, title, description, color }) => {
            const c = colorMap[color];
            return (
              <div
                key={title}
                className="group p-6 rounded-2xl border border-navy-100 hover:border-navy-200 bg-white hover:shadow-lg transition-all duration-300"
              >
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${c.bg} ring-1 ${c.ring} mb-5`}
                >
                  <Icon className={`w-7 h-7 ${c.icon}`} />
                </div>
                <h3 className="font-display text-lg font-bold text-navy-900 mb-2">{title}</h3>
                <p className="text-navy-500 leading-relaxed text-[15px]">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
