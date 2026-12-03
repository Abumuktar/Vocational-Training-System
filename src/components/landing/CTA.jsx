import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal';

export default function CTA() {
  const sectionRef = useScrollReveal();

  return (
    <section ref={sectionRef} className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal="scale"
          className="relative overflow-hidden rounded-3xl gradient-navy px-6 py-16 sm:px-16 sm:py-20 text-center"
        >
          {/* Decorative shapes */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-electric-500/10" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-accent-500/10" />
            <div className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full bg-electric-400/5" />
            {/* Floating dots */}
            <div className="absolute top-12 left-[15%] w-2 h-2 rounded-full bg-electric-400/30 animate-pulse" />
            <div className="absolute bottom-16 right-[20%] w-3 h-3 rounded-full bg-accent-400/20 animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/3 right-[10%] w-1.5 h-1.5 rounded-full bg-white/20 animate-pulse" style={{ animationDelay: '0.5s' }} />
            <div className="absolute bottom-1/3 left-[10%] w-2 h-2 rounded-full bg-electric-300/25 animate-pulse" style={{ animationDelay: '1.5s' }} />
          </div>

          <div className="relative max-w-2xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Build Your Future?
            </h2>
            <p className="text-lg text-navy-200 mb-8 leading-relaxed">
              Join thousands of learners mastering vocational skills through interactive simulations.
              Start with Electrical Installation — completely free.
            </p>
            <Link
              to="/register"
              className="group btn-accent text-base px-8 py-4 shadow-lg shadow-accent-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Create Your Free Account
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
