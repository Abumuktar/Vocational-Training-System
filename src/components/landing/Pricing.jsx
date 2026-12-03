import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../../utils/constants';
import useScrollReveal from '../../hooks/useScrollReveal';

function formatPrice(price) {
  if (price === 0) return 'Free';
  return `₦${price.toLocaleString()}`;
}

function periodLabel(period) {
  const map = { month: '/mo', quarter: '/qtr', year: '/yr', forever: '' };
  return map[period] || '';
}

export default function Pricing() {
  const sectionRef = useScrollReveal();

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-[#F8FAFC]" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16" data-reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-electric-500 mb-3">
            Pricing
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
            Invest in Your Future
          </h2>
          <p className="mt-4 text-lg text-navy-500 leading-relaxed">
            Start for free, then choose the plan that matches your learning goals.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {SUBSCRIPTION_PLANS.map((plan, idx) => (
            <div
              key={plan.id}
              data-reveal={`stagger-${idx + 1}`}
              className={`relative flex flex-col p-6 rounded-2xl border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
                plan.popular
                  ? 'border-electric-500 bg-white shadow-xl shadow-electric-500/10 ring-1 ring-electric-500'
                  : 'border-navy-200 bg-white'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-electric-500 to-electric-600 text-white shadow-md shadow-electric-500/25">
                  Most Popular
                </span>
              )}

              {/* Plan name */}
              <h3 className="font-display text-lg font-bold text-navy-900">{plan.name}</h3>

              {/* Price */}
              <div className="mt-4 mb-6">
                <span className="font-display text-4xl font-extrabold text-navy-900">
                  {formatPrice(plan.price)}
                </span>
                {plan.price > 0 && (
                  <span className="text-navy-400 text-sm ml-1">{periodLabel(plan.period)}</span>
                )}
              </div>

              {/* Features list */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-navy-600">
                    <Check className="w-5 h-5 text-success-500 mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                to="/register"
                className={`w-full text-center py-3 rounded-xl font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-electric-500 to-electric-600 text-white hover:from-electric-600 hover:to-electric-700 shadow-md shadow-electric-500/20'
                    : 'bg-navy-100 text-navy-900 hover:bg-navy-200'
                }`}
              >
                {plan.price === 0 ? 'Start Free' : 'Get Started'}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
