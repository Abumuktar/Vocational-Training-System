import { Link } from 'react-router-dom';
import {
  Zap, Car, Flame, Droplets, Satellite, Monitor,
  Smartphone, Hammer, Layers, Building2, ArrowRight,
} from 'lucide-react';
import { VOCATIONAL_DISCIPLINES } from '../../data/courses';

const iconMap = {
  Zap, Car, Flame, Droplets, Satellite, Monitor,
  Smartphone, Hammer, Layers, Building2,
};

export default function Disciplines() {
  return (
    <section className="py-20 lg:py-28 bg-brand" id="disciplines">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-electric-500 mb-3">
            Vocational Skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
            10 In-Demand Trades to Master
          </h2>
          <p className="mt-4 text-lg text-navy-500 leading-relaxed">
            From electrical installation to building construction — choose the career path that
            matches your ambition.
          </p>
        </div>

        {/* Disciplines grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {VOCATIONAL_DISCIPLINES.map((d) => {
            const Icon = iconMap[d.icon] || Zap;
            const isAvailable = d.available;

            return (
              <div
                key={d.id}
                className={`relative p-5 rounded-2xl border transition-all duration-300 ${
                  isAvailable
                    ? 'border-electric-200 bg-electric-50/30 hover:shadow-lg hover:border-electric-300 cursor-pointer'
                    : 'border-navy-100 bg-white opacity-75'
                }`}
              >
                {/* Badge */}
                {isAvailable ? (
                  <span className="absolute top-4 right-4 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-success-100 text-success-700">
                    Available Now
                  </span>
                ) : (
                  <span className="absolute top-4 right-4 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-navy-100 text-navy-500">
                    Coming Soon
                  </span>
                )}

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    isAvailable ? 'bg-electric-100 text-electric-600' : 'bg-navy-100 text-navy-400'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <h3 className="font-display text-base font-bold text-navy-900 mb-1.5">
                  {d.title}
                </h3>
                <p className="text-sm text-navy-500 leading-relaxed line-clamp-2 mb-4">
                  {d.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-3 text-xs text-navy-400 mb-4">
                  <span>{d.modules} modules</span>
                  <span className="w-1 h-1 rounded-full bg-navy-300" />
                  <span>{d.simulations} simulations</span>
                </div>

                {/* CTA */}
                {isAvailable ? (
                  <Link
                    to={`/explore/${d.id}`}
                    className="inline-flex items-center text-sm font-semibold text-electric-500 hover:text-electric-600 group"
                  >
                    Enrol Now
                    <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                ) : (
                  <span className="inline-flex items-center text-sm font-medium text-navy-400">
                    Notify Me
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* View all link */}
        <div className="text-center mt-12">
          <Link to="/explore" className="btn-secondary">
            View All Disciplines
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
