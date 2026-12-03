import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap } from 'lucide-react';
import { NAV_LINKS } from '../../utils/constants';

export default function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/98 backdrop-blur-lg shadow-sm py-0'
            : 'bg-transparent py-1'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-electric-500 flex items-center justify-center group-hover:bg-electric-600 transition-colors">
                <Zap className="w-5 h-5 text-white group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <span className="text-xl font-display font-bold text-navy-900">
                Skill<span className="text-electric-500">Forge</span>
              </span>
            </Link>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors after:absolute after:bottom-0.5 after:left-2 after:right-2 after:h-0.5 after:rounded-full after:bg-electric-500 after:transition-all after:duration-300 ${
                    location.pathname === link.path
                      ? 'text-electric-500 bg-electric-50 after:w-[calc(100%-16px)]'
                      : 'text-navy-600 hover:text-navy-900 hover:bg-navy-50 after:w-0 hover:after:w-[calc(100%-16px)]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold text-navy-700 hover:text-electric-500 transition-colors"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="btn-primary text-sm !py-2.5 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                Get Started Free
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              className="lg:hidden p-2 rounded-lg text-navy-600 hover:bg-navy-50 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            className="lg:hidden bg-white border-t border-navy-100 shadow-lg"
            style={{ animation: 'slideDown 0.25s ease-out' }}
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    location.pathname === link.path
                      ? 'text-electric-500 bg-electric-50'
                      : 'text-navy-600 hover:bg-navy-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 mt-3 border-t border-navy-100 space-y-2">
                <Link to="/login" className="block w-full btn-secondary text-sm text-center">
                  Log In
                </Link>
                <Link to="/register" className="block w-full btn-primary text-sm text-center">
                  Get Started Free
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
