import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  Platform: [
    { label: 'Explore Skills', path: '/explore' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'For Institutions', path: '/institutions' },
  ],
  'Vocational Trades': [
    { label: 'Electrical Installation', path: '/explore/electrical-installation' },
    { label: 'Automobile Mechanics', path: '/explore/automobile-mechanics' },
    { label: 'Welding & Fabrication', path: '/explore/welding-fabrication' },
    { label: 'View All Trades', path: '/explore' },
  ],
  Support: [
    { label: 'Help Centre', path: '/help' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms of Service', path: '/terms' },
  ],
};

export default function PublicFooter() {
  return (
    <footer className="bg-navy-900 text-white">
      {/* Gradient accent line */}
      <div className="h-1 bg-gradient-to-r from-electric-500 via-accent-400 to-electric-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-9 h-9 rounded-xl bg-electric-500 flex items-center justify-center group-hover:bg-electric-600 transition-colors">
                <Zap className="w-5 h-5 text-white group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <span className="text-xl font-display font-bold">
                Skill<span className="text-electric-400">Forge</span>
              </span>
            </Link>
            <p className="text-navy-300 text-sm leading-relaxed mb-6 max-w-sm">
              Master real vocational skills through interactive simulations.
              Practice safely, learn effectively and build competencies that matter.
            </p>
            <div className="space-y-3 text-sm text-navy-300">
              <a href="mailto:hello@skillforge.com" className="flex items-center gap-2 group/contact hover:text-white transition-colors duration-200">
                <Mail className="w-4 h-4 text-electric-400 group-hover/contact:text-accent-400 transition-colors duration-200" />
                <span>hello@skillforge.com</span>
              </a>
              <a href="tel:+2348000000000" className="flex items-center gap-2 group/contact hover:text-white transition-colors duration-200">
                <Phone className="w-4 h-4 text-electric-400 group-hover/contact:text-accent-400 transition-colors duration-200" />
                <span>+234 800 000 0000</span>
              </a>
              <div className="flex items-center gap-2 group/contact">
                <MapPin className="w-4 h-4 text-electric-400" />
                <span>Lagos, Nigeria</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-navy-400 mb-4">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="inline-block text-sm text-navy-300 hover:text-electric-400 hover:translate-x-1 transition-all duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-navy-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-navy-400">
            &copy; {new Date().getFullYear()} SkillForge. All rights reserved.
          </p>
          <p className="text-xs text-navy-500">
            Digital Vocational Skills Training &amp; Simulation Platform
          </p>
        </div>
      </div>
    </footer>
  );
}
