import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Network,
  LayoutDashboard,
  BookOpen,
  FileText,
  Users,
  BarChart3,
  Settings,
  Bot,
  History,
  TrendingUp,
  X,
  ArrowLeftRight,
  Sparkles,
} from 'lucide-react';
import { UserRole, NavItem } from '../../types/navigation';

export interface SidebarProps {
  role: UserRole;
  onRoleSwitch?: (newRole: UserRole) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const teacherNavItems: NavItem[] = [
  { title: 'Dashboard', path: '/teacher/dashboard', icon: LayoutDashboard },
  { title: 'My Courses', path: '/teacher/courses', icon: BookOpen },
  { title: 'Documents', path: '/teacher/documents', icon: FileText },
  { title: 'Student Management', path: '/teacher/students', icon: Users },
  { title: 'Hypergraph Explorer', path: '/teacher/hypergraph', icon: Network },
  { title: 'Analytics', path: '/teacher/analytics', icon: BarChart3 },
  { title: 'Settings', path: '/teacher/settings', icon: Settings },
];

export const studentNavItems: NavItem[] = [
  { title: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
  { title: 'My Courses', path: '/student/courses', icon: BookOpen },
  { title: 'AI Tutor', path: '/student/tutor', icon: Bot, badge: 'AI' },
  { title: 'Chat History', path: '/student/history', icon: History },
  { title: 'Learning Progress', path: '/student/progress', icon: TrendingUp },
  { title: 'Settings', path: '/student/settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  role,
  onRoleSwitch,
  isOpen = false,
  onClose,
}) => {
  const location = useLocation();
  const navItems = role === 'teacher' ? teacherNavItems : studentNavItems;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0b1120] border-r border-slate-800/80 text-slate-300 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Subtle top gradient glow */}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-indigo-600/15 to-transparent pointer-events-none" />

        {/* Brand header */}
        <div className="relative h-16 flex items-center justify-between px-5 border-b border-slate-800/70">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-blue-500 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <Network className="w-5 h-5" />
            </div>
            <div>
              <span className="text-base font-extrabold text-white tracking-tight">
                EduHyper<span className="text-indigo-400">RAG</span>
              </span>
              <span className="block text-[10px] text-slate-400 font-semibold -mt-1 uppercase tracking-[0.14em]">
                {role === 'teacher' ? 'Instructor Hub' : 'Learner Hub'}
              </span>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Active Workspace Badge */}
        <div className="relative px-4 py-3.5 border-b border-slate-800/60">
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800/80">
            <span className="text-[11px] text-slate-400 font-medium">Workspace</span>
            <span
              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                role === 'teacher'
                  ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                  : 'bg-violet-500/15 text-violet-300 border-violet-500/30'
              }`}
            >
              {role}
            </span>
          </div>
          {onRoleSwitch && (
            <button
              onClick={() => onRoleSwitch(role === 'teacher' ? 'student' : 'teacher')}
              className="mt-2 w-full flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-400 hover:text-white bg-slate-900/50 hover:bg-slate-800/90 py-1.5 px-2.5 rounded-lg border border-slate-800/80 transition-colors"
            >
              <ArrowLeftRight className="w-3 h-3" /> Switch to {role === 'teacher' ? 'Student' : 'Teacher'} View
            </button>
          )}
        </div>

        {/* Nav list */}
        <nav className="relative flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Navigation
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-white' : 'text-slate-500 group-hover:text-indigo-300'
                    }`}
                  />
                  <span>{item.title}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                    }`}
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom footer status */}
        <div className="relative p-4 border-t border-slate-800/70 bg-slate-950/40">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium">Verification Engine</span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-soft" />
              Live
            </span>
          </div>
          <div className="mt-1 text-[10px] text-slate-500">
            HyperNetX + LangGraph + Gemini
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
