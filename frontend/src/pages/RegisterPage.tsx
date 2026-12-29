import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  UserPlus,
  ArrowRight,
  AlertCircle,
  GraduationCap,
  Users,
  Sparkles,
  Mail,
  Lock,
  User,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { useAuth } from '../hooks/useAuth';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (username.trim().length < 3) {
      setError('Username must be at least 3 characters long.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setIsSubmitting(true);
    try {
      const newUser = await register({
        username: username.trim(),
        email: email.trim(),
        password,
        role,
      });

      if (newUser.role === 'teacher') {
        navigate('/teacher/dashboard', { replace: true });
      } else {
        navigate('/student/dashboard', { replace: true });
      }
    } catch (err: any) {
      let msg = 'Registration failed. Please review your input.';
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

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-hero-mesh">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-glow-lg animate-fade-in-up">
        {/* Left Visual Showcase Panel */}
        <div className="hidden lg:flex lg:col-span-5 bg-dark-mesh relative p-9 flex-col justify-between text-white overflow-hidden">
          <div className="absolute inset-0 bg-dot-grid-dark opacity-40 pointer-events-none" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-[11px] font-semibold text-violet-200 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Free Academic Access
            </div>
            <h2 className="text-2xl font-extrabold leading-snug tracking-tight">
              Start learning with <span className="text-gradient-light">zero hallucinations</span>
            </h2>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              Join as a student to explore grounded AI tutoring or as an instructor to build hypergraph-powered courses.
            </p>
          </div>

          <div className="relative z-10 space-y-3 my-8">
            <div className="flex items-start gap-2.5 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Upload unlimited PDF lecture notes and study guides</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <span>Automatic concept extraction &amp; HyperNetX graph generation</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
              <span>Line-by-line claim verification with real source snippets</span>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Privacy-first, course-scoped knowledge isolation
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-7 sm:p-10">
          <div className="mb-6">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center mb-4 shadow-md shadow-indigo-500/20 lg:hidden">
              <UserPlus className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Create your account
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Choose your role and get started in less than 30 seconds.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selection */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                Account Role
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`flex flex-col items-center justify-center gap-1.5 p-3.5 rounded-xl border text-xs font-bold transition-all ${
                    role === 'student'
                      ? 'border-violet-500 bg-violet-50 text-violet-700 ring-4 ring-violet-500/15 shadow-sm'
                      : 'border-slate-200 bg-slate-50/60 text-slate-600 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  <GraduationCap className="w-5 h-5" />
                  <span>Student Learner</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('teacher')}
                  className={`flex flex-col items-center justify-center gap-1.5 p-3.5 rounded-xl border text-xs font-bold transition-all ${
                    role === 'teacher'
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 ring-4 ring-indigo-500/15 shadow-sm'
                      : 'border-slate-200 bg-slate-50/60 text-slate-600 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  <Users className="w-5 h-5" />
                  <span>Course Instructor</span>
                </button>
              </div>
            </div>

            <Input
              label="Username"
              type="text"
              placeholder="e.g. alex_mercer"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={isSubmitting}
              leftIcon={<User className="w-4 h-4" />}
              required
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="e.g. alex@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
              leftIcon={<Mail className="w-4 h-4" />}
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="Minimum 6 characters"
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
              Register &amp; Sign In
            </Button>
          </form>

          <div className="text-center mt-6">
            <span className="text-xs text-slate-500">
              Already have an account?{' '}
              <Link to="/login" className="text-indigo-600 font-bold hover:underline">
                Sign In
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
