import { Star, Quote } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal';

const testimonials = [
  {
    name: 'Chinedu Okafor',
    role: 'Electrical Installation Learner',
    quote:
      'The simulations feel like working in a real workshop. I practised wiring circuits dozens of times before touching real cables — it made all the difference on the job.',
    rating: 5,
    initials: 'CO',
    color: 'bg-electric-500',
  },
  {
    name: 'Fatima Bello',
    role: 'Aspiring Electrician',
    quote:
      'As a career changer, I was nervous about starting from scratch. The step-by-step modules and AI guidance made everything so much clearer. I completed my first assessment with 92%.',
    rating: 5,
    initials: 'FB',
    color: 'bg-accent-500',
  },
  {
    name: 'Emmanuel Adewale',
    role: 'Vocational Training Instructor',
    quote:
      'I recommend SkillForge to all my students. The virtual workshop lets them practise safely before handling real equipment, and the competency tracking shows exactly where each learner needs support.',
    rating: 5,
    initials: 'EA',
    color: 'bg-success-500',
  },
];

export default function Testimonials() {
  const sectionRef = useScrollReveal();

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16" data-reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-electric-500 mb-3">
            Testimonials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
            Learners Love SkillForge
          </h2>
          <p className="mt-4 text-lg text-navy-500 leading-relaxed">
            Hear from people who are building real vocational skills on our platform.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, idx) => (
            <div
              key={t.name}
              data-reveal={`stagger-${idx + 1}`}
              className="relative p-6 rounded-2xl border border-navy-100 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Quote icon */}
              <Quote className="w-10 h-10 text-electric-100 mb-4" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent-400 text-accent-400" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-navy-600 leading-relaxed text-[15px] mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white text-sm font-bold ring-2 ring-white shadow-md`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy-900">{t.name}</p>
                  <p className="text-xs text-navy-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
