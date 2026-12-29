import React from 'react';
import { Network, ShieldCheck, Cpu, GitFork } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0b1120] text-slate-400 py-14 border-t border-slate-800/80 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-grid-dark opacity-40 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
                <Network className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                EduHyper<span className="text-indigo-400">RAG</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed mb-5">
              An adaptive hypergraph-driven AI tutor engineered to eliminate hallucinations in educational chatbots through high-order concept retrieval and agentic verification.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Grounded Evidence
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800">
                <Cpu className="w-3.5 h-3.5 text-indigo-400" /> LangGraph Agents
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800">
                <GitFork className="w-3.5 h-3.5 text-violet-400" /> HyperNetX Graphs
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-200 mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/#features" className="hover:text-white transition-colors">
                  Core Features
                </a>
              </li>
              <li>
                <a href="/#how-it-works" className="hover:text-white transition-colors">
                  System Workflow
                </a>
              </li>
              <li>
                <Link to="/teacher/dashboard" className="hover:text-white transition-colors">
                  Teacher Portal
                </Link>
              </li>
              <li>
                <Link to="/student/dashboard" className="hover:text-white transition-colors">
                  Student Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Foundations */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-200 mb-4">
              Architecture
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Phase 1–8 Verified Pipeline</li>
              <li>HyperNetX High-Order Graphs</li>
              <li>ChromaDB Vector Search</li>
              <li>FastAPI + React + Gemini</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} EduHyper-RAG Platform. Built for grounded learning.</p>
          <p>Enhanced Hyper-RAG with Multi-Agent Verification</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
