import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Menu, Search, Bell, ChevronDown, X } from 'lucide-react';
import DashboardSidebar from './DashboardSidebar';
import Avatar from '../common/Avatar';
import useAuthStore from '../../store/useAuthStore';

export default function DashboardLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <div className="min-h-screen bg-navy-50/40 flex">
      {/* Desktop sidebar */}
      <div className="hidden lg:block shrink-0">
        <div className="sticky top-0 h-screen">
          <DashboardSidebar
            collapsed={sidebarCollapsed}
            onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-navy-900/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-64 shadow-2xl">
            <DashboardSidebar
              collapsed={false}
              onToggle={() => {}}
              onClose={() => setMobileMenuOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-navy-100 h-16 shrink-0">
          <div className="flex items-center justify-between h-full px-4 lg:px-6">
            {/* Left: mobile menu + search */}
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden p-2 rounded-lg text-navy-500 hover:bg-navy-50"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="hidden sm:flex items-center gap-2 bg-navy-50 rounded-xl px-3 py-2 w-64 lg:w-80">
                <Search className="w-4 h-4 text-navy-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search courses, modules..."
                  className="bg-transparent text-sm text-navy-900 placeholder:text-navy-400 outline-none w-full"
                />
              </div>
            </div>

            {/* Right: notifications + user */}
            <div className="flex items-center gap-2">
              <button className="relative p-2 rounded-lg text-navy-500 hover:bg-navy-50 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-500 rounded-full" />
              </button>

              {/* User dropdown */}
              <div className="relative">
                <button
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-navy-50 transition-colors"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                >
                  <Avatar name={user?.name || 'Learner'} size="sm" />
                  <span className="hidden sm:block text-sm font-medium text-navy-700 max-w-[120px] truncate">
                    {user?.name || 'Learner'}
                  </span>
                  <ChevronDown className="w-4 h-4 text-navy-400 hidden sm:block" />
                </button>

                {userDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserDropdownOpen(false)} />
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-navy-100 py-2 z-20">
                      <div className="px-4 py-2 border-b border-navy-100">
                        <p className="text-sm font-semibold text-navy-900">{user?.name || 'Learner'}</p>
                        <p className="text-xs text-navy-500 truncate">{user?.email || 'learner@example.com'}</p>
                      </div>
                      <Link
                        to="/dashboard/settings"
                        className="block px-4 py-2 text-sm text-navy-600 hover:bg-navy-50"
                        onClick={() => setUserDropdownOpen(false)}
                      >
                        Profile Settings
                      </Link>
                      <Link
                        to="/dashboard/subscription"
                        className="block px-4 py-2 text-sm text-navy-600 hover:bg-navy-50"
                        onClick={() => setUserDropdownOpen(false)}
                      >
                        Subscription
                      </Link>
                      <button
                        onClick={() => { setUserDropdownOpen(false); logout(); }}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        Log Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6 xl:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
