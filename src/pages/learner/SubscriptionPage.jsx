import { Check, Crown, ArrowRight, Shield } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../../utils/constants';

const formatPrice = (price) => {
  if (price === 0) return 'Free';
  return `₦${price.toLocaleString()}`;
};

const periodLabels = { month: '/month', quarter: '/quarter', year: '/year', forever: '' };

export default function SubscriptionPage() {
  const currentPlan = 'free'; // mock current plan

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-navy-900">Subscription</h1>
        <p className="text-navy-500 mt-1">Manage your plan and billing.</p>
      </div>

      {/* Current plan */}
      <div className="card p-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-navy-100 text-navy-500">
              <Crown className="w-6 h-6" />
            </span>
            <div>
              <h2 className="font-display font-bold text-navy-900">Explorer Plan</h2>
              <p className="text-sm text-navy-500">Free tier — limited access</p>
            </div>
          </div>
          <span className="text-xs font-bold text-electric-500 bg-electric-50 rounded-full px-3 py-1 self-start">
            Current Plan
          </span>
        </div>

        <div className="mt-4 p-4 bg-accent-50 rounded-xl">
          <p className="text-sm text-accent-700">
            <strong>Upgrade to unlock</strong> unlimited simulations, AI-powered guidance,
            digital certificates and all premium learning resources.
          </p>
        </div>
      </div>

      {/* Plan cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = plan.id === currentPlan;
          return (
            <div
              key={plan.id}
              className={`card p-6 flex flex-col relative ${
                plan.popular ? 'border-electric-500 border-2 shadow-lg' : ''
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold bg-electric-500 text-white rounded-full px-3 py-1">
                  Most Popular
                </span>
              )}

              <h3 className="font-display font-bold text-navy-900 text-lg">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-3xl font-display font-bold text-navy-900">
                  {formatPrice(plan.price)}
                </span>
                <span className="text-sm text-navy-500">{periodLabels[plan.period]}</span>
              </div>

              <ul className="mt-5 space-y-2.5 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-navy-700">
                    <Check className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                {isCurrent ? (
                  <button
                    disabled
                    className="w-full py-2.5 text-sm font-semibold text-navy-400 bg-navy-100 rounded-xl cursor-not-allowed"
                  >
                    Current Plan
                  </button>
                ) : (
                  <button
                    className={`w-full py-2.5 text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-1 transition ${
                      plan.popular
                        ? 'bg-electric-500 text-white hover:bg-electric-600'
                        : 'bg-navy-900 text-white hover:bg-navy-800'
                    }`}
                  >
                    Upgrade <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Billing info placeholder */}
      <div className="card p-6 mt-8">
        <div className="flex items-center gap-2 mb-3">
          <Shield className="w-5 h-5 text-electric-500" />
          <h3 className="font-display font-bold text-navy-900">Billing & Security</h3>
        </div>
        <p className="text-sm text-navy-600">
          All transactions are secured with 256-bit encryption. You can cancel or change
          your subscription at any time. No hidden fees.
        </p>
      </div>
    </div>
  );
}
