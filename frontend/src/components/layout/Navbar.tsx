import React, { useState } from 'react';
import { Menu, Search, User, ExternalLink, LogOut, Share2, Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { UserRole } from '../../types/navigation';
import { useAuth } from '../../hooks/useAuth';

export interface NavbarProps {
  role: UserRole;
  onMenuToggle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ role, onMenuToggle }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200/70 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      {/* Left: Mobile hamburger & Search input */}
      <div className="flex items-center gap-3 sm:gap-4 flex-1 max-w-lg">
        <button
          onClick={onMenuToggle}
          className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 lg:hidden focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative w-full max-w-xs sm:max-w-md hidden sm:block">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search courses, documents, or concepts..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-100/70 border border-slate-200/80 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
            disabled
            title="Quick search coming soon"
          />
        </div>
      </div>

      {/* Right: Quick actions & profile */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        <button
          type="button"
          onClick={handleCopyLink}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl border border-indigo-200/70 transition-colors"
          title="Copy shareable link to clipboard"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700">Link Copied!</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Link</span>
            </>
          )}
        </button>

        <Link
          to="/"
          className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-700 hover:bg-slate-100 rounded-xl border border-slate-200/80 transition-colors"
          title="Return to public portal"
        >
          <span>Home</span>
          <ExternalLink className="w-3 h-3" />
        </Link>

        {/* Authenticated user profile */}
        <div className="flex items-center gap-2.5 pl-2.5 sm:pl-3 border-l border-slate-200/80">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 p-[2px] shadow-xs">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-indigo-700 font-extrabold text-xs uppercase">
              {user ? user.username.charAt(0) : <User className="w-4 h-4" />}
            </div>
          </div>
          <div className="hidden md:block text-left leading-tight">
            <div className="text-xs font-bold text-slate-800">
              {user ? user.username : role === 'teacher' ? 'Instructor' : 'Student'}
            </div>
            <div className="text-[10px] text-slate-500 font-semibold capitalize">
              {user ? `${user.role} Account` : 'Guest Session'}
            </div>
          </div>

          {user && (
            <button
              onClick={handleLogout}
              className="ml-1 p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
