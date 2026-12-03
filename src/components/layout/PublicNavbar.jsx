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
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-electric-500 flex items-center justify-center group-hover:bg-electric-600 transition-colors">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className={`text-xl font-display font-bold transition-colors ${scrolled ? 'text-navy-900' : 'text-white'}`}>
              Skill<span className="text-electric-500">Forge</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  location.pathname === link.path
                    ? scrolled ? 'text-electric-500 bg-electric-50' : 'text-white bg-white/10'
                    : scrolled ? 'text-navy-600 hover:text-navy-900 hover:bg-navy-50' : 'text-navy-200 hover:text-white hover:bg-white/10'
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
              className={`px-4 py-2 text-sm font-semibold transition-colors ${scrolled ? 'text-navy-700 hover:text-electric-500' : 'text-white/80 hover:text-white'}`}
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="btn-primary text-sm !py-2.5"
            >
              Get Started Free
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-navy-600 hover:bg-navy-50' : 'text-white hover:bg-white/10'}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-navy-100 shadow-lg">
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
  );
}
