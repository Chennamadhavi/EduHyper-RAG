import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Network,
  Upload,
  BookOpen,
  ShieldCheck,
  Cpu,
  FileSearch,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Users,
  Activity,
  Zap,
  Lock,
  Layers,
  ChevronRight,
  Bot,
} from 'lucide-react';
import Button from '../components/common/Button';
import Card, { CardContent } from '../components/common/Card';
import Badge from '../components/common/Badge';
import { getBackendHealth } from '../services/api';
import { HealthResponse } from '../types/api';

export const LandingPage: React.FC = () => {
  const [backendHealth, setBackendHealth] = useState<HealthResponse | null>(null);
  const [checkingHealth, setCheckingHealth] = useState(true);

  useEffect(() => {
    getBackendHealth()
      .then((data) => setBackendHealth(data))
      .catch(() => setBackendHealth(null))
      .finally(() => setCheckingHealth(false));
  }, []);

  const features = [
    {
      icon: Upload,
      title: 'Smart PDF Ingestion',
      description:
        'Upload textbooks, lecture notes, or research papers. Dual semantic and structural chunking strips noisy headers automatically.',
      badge: 'Phase 1',
      accent: 'from-blue-500 to-indigo-600',
      softBg: 'bg-blue-50 text-blue-600',
    },
    {
      icon: Network,
      title: 'Hypergraph Retrieval',
      description:
        'Unlike flat pairwise graphs, HyperNetX hyperedges link 3+ interrelated concepts simultaneously for deeper academic reasoning.',
      badge: 'Phase 3 & 4',
      accent: 'from-violet-500 to-purple-600',
      softBg: 'bg-violet-50 text-violet-600',
    },
    {
      icon: Cpu,
      title: 'Agentic Verification',
      description:
        'A LangGraph state machine iteratively verifies evidence completeness and triggers targeted re-retrieval when context is missing.',
      badge: 'Phase 5',
      accent: 'from-indigo-500 to-blue-600',
      softBg: 'bg-indigo-50 text-indigo-600',
    },
    {
      icon: BookOpen,
      title: 'Grounded AI Synthesis',
      description:
        'Every answer is generated strictly from verified course material with structured bullet points and traceable chunk IDs.',
      badge: 'Phase 6',
      accent: 'from-sky-500 to-cyan-600',
      softBg: 'bg-sky-50 text-sky-600',
    },
    {
      icon: ShieldCheck,
      title: 'Hallucination Detection',
      description:
        'Decomposes responses into atomic claims, verifies each claim against evidence, and flags unsupported or out-of-scope queries.',
      badge: 'Phase 7',
      accent: 'from-emerald-500 to-teal-600',
      softBg: 'bg-emerald-50 text-emerald-600',
    },
    {
      icon: FileSearch,
      title: 'Source Explainability',
      description:
        'Expandable source cards, similarity scores, confidence badges, and hypergraph concept chips give full transparency.',
      badge: 'Phase 8',
      accent: 'from-amber-500 to-orange-500',
      softBg: 'bg-amber-50 text-amber-600',
    },
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Upload & Chunk',
      description: 'PDFs are parsed, cleaned of noisy headers, and split into semantic units.',
      icon: Upload,
    },
    {
      step: '02',
      title: 'Build Hypergraph',
      description: 'Concepts and higher-order relations (≥3 entities) form a HyperNetX graph.',
      icon: Network,
    },
    {
      step: '03',
      title: 'Verify Evidence',
      description: 'Hybrid vector + hypergraph search feeds a LangGraph verification agent.',
      icon: Cpu,
    },
    {
      step: '04',
      title: 'Deliver Trusted Answer',
      description: 'Students receive structured answers with grounding bars and exact citations.',
      icon: ShieldCheck,
    },
  ];

  const metrics = [
    { label: 'Pipeline Stages', value: '8-Phase', sub: 'End-to-end verified' },
    { label: 'Relation Order', value: '≥ 3 Nodes', sub: 'True hyperedges' },
    { label: 'Claim Auditing', value: 'Line-by-Line', sub: 'Zero fake citations' },
    { label: 'Access Anywhere', value: 'Web Ready', sub: 'Student & Instructor' },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* =====================================================================
          HERO SECTION
         ===================================================================== */}
      <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-20 overflow-hidden bg-hero-mesh">
        <div className="absolute inset-0 bg-dot-grid opacity-55 pointer-events-none" />
        {/* Soft decorative blurred orbs */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-12 -right-24 w-96 h-96 bg-violet-400/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 text-center lg:text-left animate-fade-in-up">
              {/* Live status pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur border border-indigo-200/80 text-xs font-semibold text-indigo-700 mb-6 shadow-sm">
                <span
                  className={`w-2 h-2 rounded-full ${
                    checkingHealth
                      ? 'bg-amber-400 animate-pulse'
                      : backendHealth
                      ? 'bg-emerald-500 animate-pulse-soft'
                      : 'bg-slate-400'
                  }`}
                />
                <span>
                  {checkingHealth
                    ? 'Connecting to AI Engine...'
                    : backendHealth
                    ? 'AI Tutor & Verification Engine Live'
                    : 'Hypergraph-Driven AI Tutoring'}
                </span>
                <Sparkles className="w-3.5 h-3.5 text-violet-500" />
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-[58px] font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                Learn Deeper with{' '}
                <span className="text-gradient block sm:inline">Verified AI Tutoring</span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Upload any course PDF and get crystal-clear, hallucination-checked answers powered by{' '}
                <strong className="text-slate-800 font-semibold">HyperNetX knowledge hypergraphs</strong>{' '}
                and <strong className="text-slate-800 font-semibold">LangGraph verification agents</strong>.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <Link to="/register" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Start Learning Free
                  </Button>
                </Link>
                <Link to="/login" className="w-full sm:w-auto">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    Try Live Demo
                  </Button>
                </Link>
              </div>

              {/* Trust Highlights */}
              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Traceable PDF citations
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-indigo-500" /> Out-of-scope detection
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-violet-500" /> Instant hypergraph sync
                </span>
              </div>
            </div>

            {/* Right Interactive Product Preview Card */}
            <div className="lg:col-span-6 animate-float">
              <div className="relative mx-auto max-w-xl">
                {/* Glow behind card */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-blue-500 to-violet-600 opacity-20 blur-xl" />

                <div className="relative rounded-3xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-glow-lg overflow-hidden">
                  {/* Mock window top bar */}
                  <div className="px-5 py-3.5 bg-slate-50/90 border-b border-slate-200/80 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-rose-400" />
                      <span className="w-3 h-3 rounded-full bg-amber-400" />
                      <span className="w-3 h-3 rounded-full bg-emerald-400" />
                      <span className="ml-2 text-xs font-semibold text-slate-500">
                        AI Tutor Workspace
                      </span>
                    </div>
                    <Badge variant="success" size="sm">
                      <ShieldCheck className="w-3 h-3" /> VERIFIED
                    </Badge>
                  </div>

                  {/* Mock chat body */}
                  <div className="p-5 sm:p-6 space-y-4">
                    {/* User bubble */}
                    <div className="flex justify-end">
                      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-2xl rounded-tr-sm shadow-sm max-w-[85%]">
                        Explain the factors affecting plant location in Operations Management.
                      </div>
                    </div>

                    {/* Tutor response card */}
                    <div className="rounded-2xl bg-slate-50/90 border border-slate-200/80 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200/70">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center">
                            <Bot className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-xs font-bold text-slate-800">
                            EduHyper-RAG Tutor
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-medium text-slate-500">Grounded</span>
                          <div className="w-16 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                            <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
                          </div>
                          <span className="text-[11px] font-bold text-emerald-700">98%</span>
                        </div>
                      </div>

                      <div className="text-xs text-slate-700 leading-relaxed space-y-1.5">
                        <p>
                          Key factors from <strong>UNIT II MS.pdf</strong> include:
                        </p>
                        <ul className="space-y-1 pl-1">
                          <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                            <span>
                              <strong>Nearness to Market:</strong> Cuts transport cost &amp; improves customer feedback.
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0" />
                            <span>
                              <strong>Power &amp; Fuel:</strong> Access to coal, oil, or electricity (e.g., Bihar steel plants).
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                            <span>
                              <strong>Climate &amp; Labour:</strong> Skilled workforce availability and process suitability.
                            </span>
                          </li>
                        </ul>
                      </div>

                      {/* Concept hyperedge chips */}
                      <div className="pt-2 flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                          Hyperedge:
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/70">
                          #PlantLocation
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-violet-50 text-violet-700 border border-violet-200/70">
                          #RawMaterials
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                          #CostOptimization
                        </span>
                      </div>
                    </div>

                    {/* Floating source pill */}
                    <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-indigo-50/70 border border-indigo-100 text-[11px]">
                      <span className="font-semibold text-indigo-800 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-indigo-600" />
                        Cited chunk: semantic_0000
                      </span>
                      <span className="text-indigo-600 font-semibold flex items-center gap-0.5">
                        Inspect source <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Strip */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white/85 backdrop-blur border border-slate-200/80 p-5 text-center shadow-soft"
              >
                <div className="text-xl sm:text-2xl font-extrabold text-gradient">{m.value}</div>
                <div className="text-xs font-bold text-slate-800 mt-1">{m.label}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{m.sub}</div>
              </div>
            ))}
          </div>

          {backendHealth && (
            <div className="mt-6 max-w-md mx-auto px-4 py-2 rounded-full bg-emerald-50/90 border border-emerald-200 text-xs text-emerald-800 flex items-center justify-center gap-2">
              <Activity className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>
                Connected to <strong>{backendHealth.app_name}</strong> v{backendHealth.version}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          FEATURES SECTION
         ===================================================================== */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <Badge variant="primary" className="mb-3">
            <Sparkles className="w-3 h-3" /> Core Capabilities
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Engineered for Trustworthy AI Education
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Standard chatbots guess when questions cross multiple topics. EduHyper-RAG grounds every answer in your actual syllabus with verifiable multi-concept reasoning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Card key={idx} hover className="group flex flex-col justify-between relative">
                <div
                  className={`h-1 w-full bg-gradient-to-r ${feature.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-11 h-11 rounded-2xl ${feature.softBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge variant="default" size="sm">
                      {feature.badge}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          HOW IT WORKS SECTION (DARK SHOWCASE)
         ===================================================================== */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="relative rounded-3xl bg-dark-mesh text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl border border-slate-800">
          <div className="absolute inset-0 bg-dot-grid-dark opacity-45 pointer-events-none" />
          <div className="relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-[11px] uppercase font-bold tracking-widest text-indigo-300">
                System Architecture
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-4">
                How <span className="text-gradient-light">EduHyper-RAG</span> Works
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
                A transparent 4-stage pipeline turning raw lecture PDFs into verified, citation-backed learning conversations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {workflowSteps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div
                    key={idx}
                    className="relative p-6 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-sm hover:bg-white/[0.07] hover:border-indigo-400/40 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/30 to-violet-500/30 border border-indigo-400/30 flex items-center justify-center text-indigo-200">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-2xl font-black text-white/15 font-mono select-none">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ROLE PORTALS SECTION
         ===================================================================== */}
      <section id="portals" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge variant="purple" className="mb-3">
            Dedicated Workspaces
          </Badge>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Built for Both Instructors &amp; Students
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Tailored tools for creating knowledge bases and mastering complex concepts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Teacher Portal Card */}
          <Card hover className="relative overflow-hidden">
            <div className="h-2 w-full bg-gradient-to-r from-indigo-600 to-blue-500" />
            <CardContent className="p-7 sm:p-8 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">Instructor Portal</h3>
                    <p className="text-xs font-medium text-slate-500">
                      Courses, PDF ingestion &amp; analytics
                    </p>
                  </div>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-600 mb-7">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    Upload PDFs to auto-build HyperNetX knowledge graphs
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    Explore interactive multi-concept hyperedge canvas
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    Audit student queries &amp; hallucination metrics
                  </li>
                </ul>
              </div>
              <Link to="/teacher/dashboard">
                <Button
                  variant="secondary"
                  size="md"
                  className="w-full"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Open Instructor Portal
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Student Portal Card */}
          <Card hover className="relative overflow-hidden">
            <div className="h-2 w-full bg-gradient-to-r from-violet-600 to-purple-500" />
            <CardContent className="p-7 sm:p-8 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">Student Portal</h3>
                    <p className="text-xs font-medium text-slate-500">
                      Adaptive AI tutor &amp; progress tracking
                    </p>
                  </div>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-600 mb-7">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-violet-500 shrink-0" />
                    Ask curriculum questions &amp; get grounded answers
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-violet-500 shrink-0" />
                    Inspect exact PDF source chunks &amp; similarity scores
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-violet-500 shrink-0" />
                    Review chat history and mastery progress over time
                  </li>
                </ul>
              </div>
              <Link to="/student/dashboard">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Open Student Portal
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* =====================================================================
          FINAL CTA BANNER
         ===================================================================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 p-8 sm:p-12 text-center text-white overflow-hidden shadow-glow-lg">
          <div className="absolute inset-0 bg-dot-grid-dark opacity-30 pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Ready to experience hallucination-free AI tutoring?
            </h2>
            <p className="text-sm sm:text-base text-indigo-100 leading-relaxed">
              Create your free Student or Instructor account in seconds — or test drive the live demo immediately.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link to="/register">
                <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-indigo-700 font-bold text-sm hover:bg-indigo-50 shadow-lg transition-all active:scale-[0.98]">
                  Create Free Account <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link to="/login">
                <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/30 font-semibold text-sm backdrop-blur transition-all">
                  Sign In to Demo
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
