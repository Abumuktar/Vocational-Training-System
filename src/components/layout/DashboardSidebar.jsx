import { NavLink } from 'react-router-dom';
import {
  Zap, LayoutDashboard, GraduationCap, BookOpen, Wrench,
  ClipboardCheck, TrendingUp, Award, Trophy, Settings,
  LogOut, ChevronsLeft, ChevronsRight, Crown,
} from 'lucide-react';
import Avatar from '../common/Avatar';
import Badge from '../common/Badge';
import useAuthStore from '../../store/useAuthStore';

const iconMap = {
  LayoutDashboard, GraduationCap, BookOpen, Wrench,
  ClipboardCheck, TrendingUp, Award, Trophy,
};

import { DASHBOARD_NAV } from '../../utils/constants';

export default function DashboardSidebar({ collapsed, onToggle, onClose }) {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <aside
      className={`flex flex-col h-full bg-white border-r border-navy-100 transition-all duration-300 ${
        collapsed ? 'w-[72px]' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 h-16 border-b border-navy-100 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-electric-500 flex items-center justify-center shrink-0">
          <Zap className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <span className="text-lg font-display font-bold text-navy-900 truncate">
            Skill<span className="text-electric-500">Forge</span>
          </span>
        )}
      </div>

      {/* User info */}
      {!collapsed && (
        <div className="px-4 py-4 border-b border-navy-100 shrink-0">
          <div className="flex items-center gap-3">
            <Avatar name={user?.name || 'Learner'} size="md" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-navy-900 truncate">
                {user?.name || 'Learner'}
              </p>
              <Badge variant="info" size="sm">
                <Crown className="w-3 h-3" />
                Free Plan
              </Badge>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {DASHBOARD_NAV.map((item) => {
          const Icon = iconMap[item.icon] || LayoutDashboard;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-electric-50 text-electric-600'
                    : 'text-navy-600 hover:bg-navy-50 hover:text-navy-900'
                } ${collapsed ? 'justify-center' : ''}`
              }
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="border-t border-navy-100 p-2 space-y-0.5 shrink-0">
        <NavLink
          to="/dashboard/settings"
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              isActive
                ? 'bg-electric-50 text-electric-600'
                : 'text-navy-600 hover:bg-navy-50 hover:text-navy-900'
            } ${collapsed ? 'justify-center' : ''}`
          }
          title={collapsed ? 'Settings' : undefined}
        >
          <Settings className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Settings</span>}
        </NavLink>
        <button
          onClick={logout}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium w-full
            text-navy-600 hover:bg-red-50 hover:text-red-600 transition-colors ${
              collapsed ? 'justify-center' : ''
            }`}
          title={collapsed ? 'Log Out' : undefined}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>

      {/* Collapse toggle – desktop only */}
      <button
        onClick={onToggle}
        className="hidden lg:flex items-center justify-center h-10 border-t border-navy-100 text-navy-400 hover:text-navy-700 hover:bg-navy-50 transition-colors"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronsRight className="w-4 h-4" /> : <ChevronsLeft className="w-4 h-4" />}
      </button>
    </aside>
  );
}
