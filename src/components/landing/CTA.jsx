import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl gradient-navy px-6 py-16 sm:px-16 sm:py-20 text-center">
          {/* Decorative shapes */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-electric-500/10" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-accent-500/10" />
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
              className="btn-accent text-base px-8 py-4 shadow-lg shadow-accent-500/25"
            >
              Create Your Free Account
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
