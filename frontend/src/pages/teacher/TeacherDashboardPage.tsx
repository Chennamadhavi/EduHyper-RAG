import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  FileText,
  Users,
  Network,
  BarChart3,
  Plus,
  ArrowRight,
  ShieldCheck,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import analyticsService from '../../services/analyticsService';
import { TeacherAnalyticsResponse } from '../../types/analytics';
import { useAuth } from '../../hooks/useAuth';

export const TeacherDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<TeacherAnalyticsResponse | null>(null);

  useEffect(() => {
    analyticsService.getTeacherAnalytics().then(setStats).catch(() => null);
  }, []);

  const statCards = [
    {
      label: 'Active Courses',
      value: stats ? stats.total_courses : '—',
      sub: 'Under management',
      icon: BookOpen,
      iconBg: 'bg-indigo-50 text-indigo-600',
      valueColor: 'text-slate-900',
      bar: 'from-indigo-500 to-blue-500',
    },
    {
      label: 'Indexed Documents',
      value: stats ? stats.total_documents : '—',
      sub: 'Knowledge base sources',
      icon: FileText,
      iconBg: 'bg-violet-50 text-violet-600',
      valueColor: 'text-violet-700',
      bar: 'from-violet-500 to-purple-500',
    },
    {
      label: 'Student Queries',
      value: stats ? stats.total_queries : '—',
      sub: 'Interactions logged',
      icon: HelpCircle,
      iconBg: 'bg-sky-50 text-sky-600',
      valueColor: 'text-sky-700',
      bar: 'from-sky-500 to-cyan-500',
    },
    {
      label: 'Mean Grounding',
      value: stats ? `${Math.round(stats.avg_support_score * 100)}%` : '—',
      sub: 'Factual evidence accuracy',
      icon: ShieldCheck,
      iconBg: 'bg-emerald-50 text-emerald-600',
      valueColor: 'text-emerald-700',
      bar: 'from-emerald-500 to-teal-500',
    },
  ];

  const modules = [
    {
      title: 'Course Management',
      description: 'Create courses, organize syllabi, and manage student access scopes.',
      to: '/teacher/courses',
      cta: 'View Courses',
      badge: 'Management',
      badgeVariant: 'outline' as const,
      icon: BookOpen,
      iconBg: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'Document Processing',
      description: 'Upload textbook PDFs to run automatic chunking, concept extraction, and indexing.',
      to: '/teacher/documents',
      cta: 'Manage Documents',
      badge: 'Phase 1–4',
      badgeVariant: 'primary' as const,
      icon: FileText,
      iconBg: 'bg-violet-50 text-violet-600',
    },
    {
      title: 'Hypergraph Explorer',
      description: 'Inspect interactive HyperNetX concept hyperedges, clusters, and relationships.',
      to: '/teacher/hypergraph',
      cta: 'Explore Graphs',
      badge: 'HyperNetX',
      badgeVariant: 'purple' as const,
      icon: Network,
      iconBg: 'bg-sky-50 text-sky-600',
    },
    {
      title: 'Student Management',
      description: 'Monitor enrolled student rosters, activity, and course assignments.',
      to: '/teacher/students',
      cta: 'View Students',
      badge: 'Roster',
      badgeVariant: 'outline' as const,
      icon: Users,
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Learning Analytics',
      description: 'Track query trends, concept bottlenecks, and hallucination verification audits.',
      to: '/teacher/analytics',
      cta: 'View Analytics',
      badge: 'Telemetry',
      badgeVariant: 'warning' as const,
      icon: BarChart3,
      iconBg: 'bg-amber-50 text-amber-600',
    },
  ];

  return (
    <div className="space-y-7 max-w-7xl animate-fade-in-up">
      {/* Welcome Hero Banner */}
      <div className="relative rounded-3xl bg-dark-mesh text-white p-7 sm:p-9 overflow-hidden shadow-glow-lg border border-slate-800">
        <div className="absolute inset-0 bg-dot-grid-dark opacity-40 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-[11px] font-bold uppercase tracking-wider text-indigo-200">
              <Sparkles className="w-3.5 h-3.5" /> Instructor Hub
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Hello, <span className="text-gradient-light">{user?.username || 'Instructor'}</span>
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Manage your curriculum knowledge bases, inspect extracted hypergraphs, and ensure students receive strictly grounded AI answers.
            </p>
          </div>
          <div className="shrink-0">
            <Link to="/teacher/documents">
              <button className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-indigo-700 font-bold text-sm hover:bg-indigo-50 shadow-lg transition-all active:scale-[0.98]">
                <Plus className="w-4 h-4" />
                Upload Document
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Live Operational Metrics Ribbon */}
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

      {/* Module Grid */}
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
          Administration Tools
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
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

export default TeacherDashboardPage;
