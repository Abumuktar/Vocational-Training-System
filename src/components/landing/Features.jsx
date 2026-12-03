import {
  MonitorPlay,
  BrainCircuit,
  Target,
  Award,
  TrendingUp,
  BookOpen,
  ArrowUpRight,
} from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal';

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
    gradientFrom: 'from-electric-500',
    gradientTo: 'to-electric-600',
    icon: 'text-electric-500',
    bar: 'bg-electric-500',
  },
  accent: {
    gradientFrom: 'from-accent-400',
    gradientTo: 'to-accent-600',
    icon: 'text-accent-500',
    bar: 'bg-accent-500',
  },
  success: {
    gradientFrom: 'from-success-400',
    gradientTo: 'to-success-600',
    icon: 'text-success-500',
    bar: 'bg-success-500',
  },
};

export default function Features() {
  const sectionRef = useScrollReveal();

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div data-reveal className="text-center max-w-2xl mx-auto mb-16">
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
          {features.map(({ icon: Icon, title, description, color }, idx) => {
            const c = colorMap[color];
            return (
              <div
                key={title}
                data-reveal
                className={`stagger-${idx + 1} group relative p-6 rounded-2xl border border-navy-100 bg-white hover:shadow-xl transition-all duration-300 overflow-hidden`}
              >
                {/* Hover accent bar */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 ${c.bar} scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top`}
                />

                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${c.gradientFrom} ${c.gradientTo} mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy-900 mb-2 flex items-center gap-2">
                  {title}
                  <ArrowUpRight className="w-4 h-4 text-navy-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </h3>
                <p className="text-navy-500 leading-relaxed text-[15px]">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
