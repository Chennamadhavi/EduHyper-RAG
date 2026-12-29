import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  AlertCircle,
  Key,
  UserCheck,
  Network,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Mail,
  Lock,
} from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { useAuth } from '../hooks/useAuth';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectPath = searchParams.get('redirect');

  const { login } = useAuth();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!identifier.trim() || !password) {
      setError('Please provide both username/email and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await login({ username: identifier.trim(), password });
      if (redirectPath) {
        navigate(redirectPath, { replace: true });
      } else if (user.role === 'teacher') {
        navigate('/teacher/dashboard', { replace: true });
      } else {
        navigate('/student/dashboard', { replace: true });
      }
    } catch (err: any) {
      let msg = 'Authentication failed. Please verify your credentials.';
      if (err.response?.data?.detail) {
        if (typeof err.response.data.detail === 'string') {
          msg = err.response.data.detail;
        } else if (Array.isArray(err.response.data.detail)) {
          msg = err.response.data.detail
            .map((d: any) => d.msg || 'Invalid field')
            .join('; ');
        }
      } else if (!err.response) {
        msg = 'Cannot connect to backend server. Please try again in a moment.';
      }
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickFill = (u: string, p: string) => {
    setIdentifier(u);
    setPassword(p);
    setError(null);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-hero-mesh">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-glow-lg animate-fade-in-up">
        {/* Left Visual Showcase Panel */}
        <div className="hidden lg:flex lg:col-span-5 bg-dark-mesh relative p-9 flex-col justify-between text-white overflow-hidden">
          <div className="absolute inset-0 bg-dot-grid-dark opacity-40 pointer-events-none" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-[11px] font-semibold text-indigo-200 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Verified AI Learning
            </div>
            <h2 className="text-2xl font-extrabold leading-snug tracking-tight">
              Welcome back to <span className="text-gradient-light">EduHyper-RAG</span>
            </h2>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              Access your courses, interactive hypergraphs, and citation-backed AI tutoring workspace from anywhere.
            </p>
          </div>

          <div className="relative z-10 space-y-3 my-8">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.06] border border-white/10">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <div className="text-xs">
                <div className="font-bold text-white">Hallucination Auditing</div>
                <div className="text-slate-400">Every claim checked against PDFs</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.06] border border-white/10">
              <Network className="w-5 h-5 text-indigo-400 shrink-0" />
              <div className="text-xs">
                <div className="font-bold text-white">HyperNetX Graphs</div>
                <div className="text-slate-400">High-order concept connections</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.06] border border-white/10">
              <CheckCircle2 className="w-5 h-5 text-violet-400 shrink-0" />
              <div className="text-xs">
                <div className="font-bold text-white">Try Demo Instantly</div>
                <div className="text-slate-400">One-click Teacher &amp; Student access</div>
              </div>
            </div>
          </div>

          <div className="relative z-10 text-[11px] text-slate-500">
            Secure JWT Authentication • Role-Based Workspaces
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-7 sm:p-10">
          <div className="mb-7">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center mb-4 shadow-md shadow-indigo-500/20 lg:hidden">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Sign in to your account
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Enter your credentials or choose a quick demo profile below.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Username or Email"
              type="text"
              placeholder="e.g. student or teacher@eduhyperrag.edu"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              disabled={isSubmitting}
              leftIcon={<Mail className="w-4 h-4" />}
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isSubmitting}
              leftIcon={<Lock className="w-4 h-4" />}
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              isLoading={isSubmitting}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Sign In
            </Button>
          </form>

          {/* Quick-Fill Demo Accounts */}
          <div className="mt-7 pt-6 border-t border-slate-200/80 space-y-3">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider text-center flex items-center justify-center gap-1.5">
              <Key className="w-3.5 h-3.5 text-indigo-500" />
              One-Click Demo Accounts
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleQuickFill('teacher', 'password123')}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-indigo-200/80 bg-indigo-50/50 text-indigo-800 hover:bg-indigo-100/80 text-xs font-semibold transition-colors"
              >
                <UserCheck className="w-4 h-4 text-indigo-600" />
                <span>Instructor Demo</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('student', 'password123')}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-violet-200/80 bg-violet-50/50 text-violet-800 hover:bg-violet-100/80 text-xs font-semibold transition-colors"
              >
                <UserCheck className="w-4 h-4 text-violet-600" />
                <span>Student Demo</span>
              </button>
            </div>
          </div>

          <div className="text-center mt-6">
            <span className="text-xs text-slate-500">
              Don't have an account yet?{' '}
              <Link to="/register" className="text-indigo-600 font-bold hover:underline">
                Create one free
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
