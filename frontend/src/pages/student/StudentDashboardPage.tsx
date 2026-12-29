import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Bot,
  History,
  TrendingUp,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  HelpCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import analyticsService from '../../services/analyticsService';
import { StudentProgressResponse } from '../../types/analytics';
import { useAuth } from '../../hooks/useAuth';

export const StudentDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [progress, setProgress] = useState<StudentProgressResponse | null>(null);

  useEffect(() => {
    analyticsService.getStudentProgress().then(setProgress).catch(() => null);
  }, []);

  const statCards = [
    {
      label: 'Questions Asked',
      value: progress ? progress.total_queries : '—',
      sub: 'Tutor sessions logged',
      icon: HelpCircle,
      iconBg: 'bg-indigo-50 text-indigo-600',
      valueColor: 'text-slate-900',
      bar: 'from-indigo-500 to-blue-500',
    },
    {
      label: 'Enrolled Courses',
      value: progress ? progress.enrolled_courses_count : '—',
      sub: 'Active curricula',
      icon: BookOpen,
      iconBg: 'bg-violet-50 text-violet-600',
      valueColor: 'text-violet-700',
      bar: 'from-violet-500 to-purple-500',
    },
    {
      label: 'Avg Grounding',
      value: progress ? `${Math.round(progress.avg_support_score * 100)}%` : '—',
      sub: 'Factual support score',
      icon: ShieldCheck,
      iconBg: 'bg-emerald-50 text-emerald-600',
      valueColor: 'text-emerald-700',
      bar: 'from-emerald-500 to-teal-500',
    },
    {
      label: 'Verified Rate',
      value: progress ? `${progress.verified_rate_pct.toFixed(0)}%` : '—',
      sub: 'Hallucination-free answers',
      icon: TrendingUp,
      iconBg: 'bg-amber-50 text-amber-600',
      valueColor: 'text-amber-700',
      bar: 'from-amber-500 to-orange-500',
    },
  ];

  const modules = [
    {
      title: 'AI Tutor Workspace',
      description: 'Ask questions grounded strictly in course PDFs with verifiable hypergraph citations.',
      to: '/student/tutor',
      cta: 'Open Tutor',
      badge: 'Core AI',
      badgeVariant: 'primary' as const,
      icon: Bot,
      iconBg: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'My Enrolled Courses',
      description: 'Browse available courses, enroll instantly, and access verified textbook documents.',
      to: '/student/courses',
      cta: 'View Courses',
      badge: 'Curriculum',
      badgeVariant: 'outline' as const,
      icon: BookOpen,
      iconBg: 'bg-sky-50 text-sky-600',
    },
    {
      title: 'Question History',
      description: 'Revisit past tutoring explanations, confidence scores, and cited source chunks.',
      to: '/student/history',
      cta: 'View History',
      badge: 'Archive',
      badgeVariant: 'outline' as const,
      icon: History,
      iconBg: 'bg-violet-50 text-violet-600',
    },
    {
      title: 'Learning Progress',
      description: 'Track your concept grounding accuracy, verified rate, and study momentum.',
      to: '/student/progress',
      cta: 'View Progress',
      badge: 'Mastery',
      badgeVariant: 'success' as const,
      icon: TrendingUp,
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
  ];

  return (
    <div className="space-y-7 max-w-7xl animate-fade-in-up">
      {/* Welcome Hero Banner */}
      <div className="relative rounded-3xl bg-dark-mesh text-white p-7 sm:p-9 overflow-hidden shadow-glow-lg border border-slate-800">
        <div className="absolute inset-0 bg-dot-grid-dark opacity-40 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-[11px] font-bold uppercase tracking-wider text-violet-200">
              <Sparkles className="w-3.5 h-3.5" /> Learner Hub
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, <span className="text-gradient-light">{user?.username || 'Student'}</span>
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Your personalized AI tutor is ready. Pick a course document and get grounded, hallucination-verified explanations with exact PDF citations.
            </p>
          </div>
          <div className="shrink-0">
            <Link to="/student/tutor">
              <button className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-indigo-700 font-bold text-sm hover:bg-indigo-50 shadow-lg transition-all active:scale-[0.98]">
                <Sparkles className="w-4 h-4 text-violet-600" />
                Ask AI Tutor
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Live Metrics Ribbon */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s, idx) => {
          const Icon = s.icon;
          return (
            <Card key={idx} className="relative overflow-hidden">
              <div className={`h-1 w-full bg-gradient-to-r ${s.bar}`} />
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-500">{s.label}</span>
                  <div className={`w-8 h-8 rounded-xl ${s.iconBg} flex items-center justify-center`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${s.valueColor}`}>
                  {s.value}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">{s.sub}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Module Cards Grid */}
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
          Your Learning Tools
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {modules.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <Link key={idx} to={mod.to} className="group block">
                <Card hover className="h-full">
                  <CardHeader className="border-b-0 pb-2">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-11 h-11 rounded-2xl ${mod.iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <Badge variant={mod.badgeVariant} size="sm">
                        {mod.badge}
                      </Badge>
                    </div>
                    <CardTitle className="mt-4 group-hover:text-indigo-700 transition-colors">
                      {mod.title}
                    </CardTitle>
                    <CardDescription>{mod.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 group-hover:gap-2.5 transition-all">
                      {mod.cta} <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboardPage;
