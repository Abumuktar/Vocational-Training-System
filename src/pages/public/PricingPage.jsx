import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Pricing from '../../components/landing/Pricing';

const faqs = [
  {
    q: 'Can I try SkillForge for free?',
    a: 'Yes. The Explorer plan gives you free access to one vocational course with up to two simulations per month — no credit card required.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept debit cards, bank transfers and mobile money. Institutional clients can also pay by invoice.',
  },
  {
    q: 'Can I switch plans at any time?',
    a: 'Absolutely. You can upgrade or downgrade your plan from the subscription page in your dashboard. Changes take effect at the start of your next billing period.',
  },
  {
    q: 'Are there discounts for institutions?',
    a: 'Yes. We offer volume discounts for vocational training centres, TVET institutions and government-sponsored programmes. Contact us for a custom quote.',
  },
  {
    q: 'What happens when my subscription expires?',
    a: 'Your progress and certificates are retained. You revert to the Explorer plan, which lets you review completed modules but limits simulation access.',
  },
  {
    q: 'Do I get a certificate?',
    a: 'Yes. As you demonstrate competency in each module, you earn verifiable digital certificates that you can download and share with employers.',
  },
];

function FAQItem({ faq }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-navy-100 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="font-semibold text-navy-900 group-hover:text-electric-500 transition-colors pr-4">
          {faq.q}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-navy-400 flex-shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? 'max-h-40 pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-navy-600 leading-relaxed text-[15px]">{faq.a}</p>
      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <div>
      {/* Page header */}
      <div className="gradient-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-navy-200 max-w-2xl mx-auto leading-relaxed">
            Start for free, then choose the plan that suits your learning journey. No hidden fees.
          </p>
        </div>
      </div>

      {/* Pricing section */}
      <Pricing />

      {/* FAQ section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="divide-y divide-navy-100 border-t border-navy-100">
            {faqs.map((faq) => (
              <FAQItem key={faq.q} faq={faq} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
