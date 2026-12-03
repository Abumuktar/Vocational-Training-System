import { Compass, BookOpen, Wrench, ClipboardCheck, Award } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal';

const steps = [
  {
    icon: Compass,
    number: '01',
    title: 'Choose Your Trade',
    description:
      'Browse our catalogue of vocational disciplines and select the skill you want to master.',
  },
  {
    icon: BookOpen,
    number: '02',
    title: 'Enrol & Learn',
    description:
      'Access structured modules with video lessons, reading materials and interactive activities.',
  },
  {
    icon: Wrench,
    number: '03',
    title: 'Enter the Virtual Workshop',
    description:
      'Practice with realistic 2D and 3D simulations — use virtual tools, assemble components and solve real problems.',
  },
  {
    icon: ClipboardCheck,
    number: '04',
    title: 'Complete Assessments',
    description:
      'Demonstrate your competency through practical challenges and knowledge-based evaluations.',
  },
  {
    icon: Award,
    number: '05',
    title: 'Get Certified',
    description:
      'Earn digital certificates that verify your vocational competency to employers and clients.',
  },
];

export default function HowItWorks() {
  const sectionRef = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#F8FAFC]"
      id="how-it-works"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16" data-reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-electric-500 mb-3">
            How It Works
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
            Your Journey from Beginner to Certified Professional
          </h2>
          <p className="mt-4 text-lg text-navy-500 leading-relaxed">
            A clear, structured path that takes you from exploring a trade to
            demonstrating real-world competency.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div
            className="hidden lg:block absolute top-[34px] left-[10%] right-[10%] h-0.5"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-electric-500 via-electric-400 to-navy-200 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-4">
            {steps.map(({ icon: Icon, number, title, description }, idx) => (
              <div
                key={number}
                data-reveal
                className={`stagger-${idx + 1} relative flex lg:flex-col items-start lg:items-center text-left lg:text-center gap-5 lg:gap-0 group`}
              >
                {/* Vertical connecting line (mobile) */}
                {idx < steps.length - 1 && (
                  <div
                    className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-electric-400 to-navy-200 lg:hidden"
                    aria-hidden="true"
                  />
                )}

                {/* Icon circle */}
                <div className="relative z-10 flex-shrink-0 lg:mb-6">
                  <div className="w-12 h-12 lg:w-[68px] lg:h-[68px] rounded-full bg-gradient-to-br from-electric-500 to-electric-600 flex items-center justify-center shadow-lg shadow-electric-500/25 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-5 h-5 lg:w-7 lg:h-7 text-white" strokeWidth={1.8} />
                  </div>
                </div>

                {/* Content */}
                <div className="lg:px-2 pb-10 lg:pb-0">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-electric-50 text-electric-600 mb-2">
                    Step {number}
                  </span>
                  <h3 className="font-display text-lg font-bold text-navy-900 mt-1 mb-2 group-hover:text-electric-600 transition-colors duration-200">
                    {title}
                  </h3>
                  <p className="text-sm text-navy-500 leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
