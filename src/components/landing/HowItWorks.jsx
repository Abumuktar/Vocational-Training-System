import { Search, BookOpen, Wrench, ClipboardCheck, Award } from 'lucide-react';

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Choose Your Trade',
    description: 'Browse our catalogue of vocational disciplines and select the skill you want to master.',
  },
  {
    icon: BookOpen,
    number: '02',
    title: 'Enrol & Learn',
    description: 'Access structured modules with video lessons, reading materials and interactive activities.',
  },
  {
    icon: Wrench,
    number: '03',
    title: 'Enter the Virtual Workshop',
    description: 'Practice with realistic 2D and 3D simulations — use virtual tools, assemble components and solve real problems.',
  },
  {
    icon: ClipboardCheck,
    number: '04',
    title: 'Complete Assessments',
    description: 'Demonstrate your competency through practical challenges and knowledge-based evaluations.',
  },
  {
    icon: Award,
    number: '05',
    title: 'Get Certified',
    description: 'Earn digital certificates that verify your vocational competency to employers and clients.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 lg:py-28 bg-navy-50/50" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-electric-500 mb-3">
            How It Works
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
            Your Journey from Beginner to Certified Professional
          </h2>
          <p className="mt-4 text-lg text-navy-500 leading-relaxed">
            A clear, structured path that takes you from exploring a trade to demonstrating
            real-world competency.
          </p>
        </div>

        {/* Timeline — horizontal on lg, vertical on smaller */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-14 left-[10%] right-[10%] h-0.5 bg-navy-200" aria-hidden="true">
            <div className="absolute inset-0 bg-gradient-to-r from-electric-500 via-electric-500 to-navy-200" style={{ width: '40%' }} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map(({ icon: Icon, number, title, description }, idx) => (
              <div key={number} className="relative flex lg:flex-col items-start lg:items-center text-left lg:text-center gap-5 lg:gap-0">
                {/* Vertical connecting line (mobile) */}
                {idx < steps.length - 1 && (
                  <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-navy-200 lg:hidden" aria-hidden="true" />
                )}

                {/* Circle */}
                <div className="relative z-10 flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white border-2 border-electric-500 flex items-center justify-center shadow-sm lg:mb-6">
                  <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-electric-500" />
                </div>

                <div className="lg:px-2 pb-8 lg:pb-0">
                  <span className="text-xs font-bold text-electric-500 uppercase tracking-wider">
                    Step {number}
                  </span>
                  <h3 className="font-display text-lg font-bold text-navy-900 mt-1 mb-2">{title}</h3>
                  <p className="text-sm text-navy-500 leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
