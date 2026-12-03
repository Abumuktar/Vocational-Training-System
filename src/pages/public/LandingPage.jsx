import Hero from '../../components/landing/Hero';
import Features from '../../components/landing/Features';
import HowItWorks from '../../components/landing/HowItWorks';
import Disciplines from '../../components/landing/Disciplines';
import Testimonials from '../../components/landing/Testimonials';
import Pricing from '../../components/landing/Pricing';
import CTA from '../../components/landing/CTA';

export default function LandingPage() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <Disciplines />
      <Testimonials />
      <Pricing />
      <CTA />
    </>
  );
}
