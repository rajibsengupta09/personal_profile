import React, { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Layers,
  Sparkles,
  Workflow,
  CheckCircle2,
  Cpu,
  Database,
  ArrowUpRight,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FlowNode {
  id: string;
  label: string;
  sub: string;
  icon: React.ReactNode;
  color: string;
  bgLight: string;
  bgDark: string;
  borderLight: string;
  borderDark: string;
  details: string;
}

const FLOW_NODES: FlowNode[] = [
  {
    id: 'business',
    label: 'Business',
    sub: 'Enterprise Context',
    icon: <Briefcase className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    color: 'text-blue-600 dark:text-blue-400',
    bgLight: 'bg-blue-50',
    bgDark: 'dark:bg-blue-950/50',
    borderLight: 'border-blue-200',
    borderDark: 'dark:border-blue-800',
    details: '20+ years understanding business processes, supply chain, finance, and operational pain points.',
  },
  {
    id: 'technology',
    label: 'Technology',
    sub: 'Enterprise Systems',
    icon: <Database className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
    color: 'text-indigo-600 dark:text-indigo-400',
    bgLight: 'bg-indigo-50',
    bgDark: 'dark:bg-indigo-950/50',
    borderLight: 'border-indigo-200',
    borderDark: 'dark:border-indigo-800',
    details: 'Robust enterprise architecture (ERP, SAP, PeopleSoft, APIs) ensuring structural reliability.',
  },
  {
    id: 'ai',
    label: 'AI & LLMs',
    sub: 'Intelligent Layer',
    icon: <Cpu className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
    color: 'text-purple-600 dark:text-purple-400',
    bgLight: 'bg-purple-50',
    bgDark: 'dark:bg-purple-950/50',
    borderLight: 'border-purple-200',
    borderDark: 'dark:border-purple-800',
    details: 'Practical Generative AI, prompt engineering, RAG, and domain-grounded intelligence.',
  },
  {
    id: 'automation',
    label: 'Automation',
    sub: 'n8n & Execution',
    icon: <Workflow className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
    color: 'text-teal-600 dark:text-teal-400',
    bgLight: 'bg-teal-50',
    bgDark: 'dark:bg-teal-950/50',
    borderLight: 'border-teal-200',
    borderDark: 'dark:border-teal-800',
    details: 'Autonomous orchestration pipelines linking tools and delivering frictionless business execution.',
  },
];

export const Hero: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<string>('business');

  const scrollTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      const navOffset = 80;
      const pos = el.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top: pos, behavior: 'smooth' });
    }
  };

  const activeNodeData = FLOW_NODES.find((n) => n.id === selectedNode) || FLOW_NODES[0];

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden flex items-center"
    >
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-400/5 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Availability Badge */}
        <div className="flex items-center mb-6">
          <div
            id="hero-availability-status"
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-300 text-xs font-semibold shadow-xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{PERSONAL_INFO.availabilityStatus}</span>
          </div>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Core Positioning & Messaging */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-sm sm:text-base font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">
                {PERSONAL_INFO.name}
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                Independent Consultant &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 dark:from-indigo-400 dark:via-purple-300 dark:to-teal-300">
                  AI Solutions Builder
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {PERSONAL_INFO.heroDescription}
            </p>

            {/* Prominent Message Banner */}
            <div
              id="hero-brand-statement"
              className="p-4 rounded-xl bg-slate-100/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium leading-normal flex items-start gap-3"
            >
              <Sparkles className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <span>{PERSONAL_INFO.missionStatement}</span>
            </div>

            {/* 3 Prominent CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                id="hero-cta-explore-work"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 shadow-sm shadow-indigo-600/30 transition-all hover:scale-[1.02]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-cta-what-i-do"
                onClick={() => scrollTo('services')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800/90 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 shadow-xs transition-all hover:scale-[1.02]"
              >
                <Layers className="w-4 h-4 text-indigo-500" />
                <span>What I Do</span>
              </button>

              <button
                id="hero-cta-lets-connect"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 border border-indigo-200/80 dark:border-indigo-800 transition-all"
              >
                <span>Let's Connect</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Experience Trust Marks */}
            <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>20+ Years Enterprise IT</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                <span>n8n Workflow Automation</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-purple-500" />
                <span>Practical LLM &amp; RAG Systems</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Abstract Pipeline Visual (Business -> Tech -> AI -> Automation) */}
          <div className="lg:col-span-5">
            <div
              id="hero-pipeline-interactive"
              className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-lg backdrop-blur-md relative"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                    The Value Chain Engine
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                  Interactive Node Flow
                </span>
              </div>

              {/* Connected Flow Pipeline */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                {FLOW_NODES.map((node, index) => {
                  const isSelected = selectedNode === node.id;
                  return (
                    <button
                      key={node.id}
                      id={`hero-flow-node-${node.id}`}
                      onClick={() => setSelectedNode(node.id)}
                      className={`text-left p-3.5 rounded-xl border transition-all duration-200 relative group ${
                        isSelected
                          ? `${node.bgLight} ${node.bgDark} ${node.borderLight} ${node.borderDark} ring-2 ring-indigo-500/20 shadow-xs`
                          : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="p-2 rounded-lg bg-white dark:bg-slate-800 shadow-xs border border-slate-200/50 dark:border-slate-700">
                          {node.icon}
                        </div>
                        <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 font-semibold">
                          0{index + 1}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {node.label}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {node.sub}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Selected Node Details Box */}
              <div
                id="hero-node-details-card"
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-750 text-xs text-slate-700 dark:text-slate-300"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-slate-900 dark:text-white text-xs">
                    {activeNodeData.label} Perspective:
                  </span>
                  <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium">
                    {activeNodeData.sub}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11.5px]">
                  {activeNodeData.details}
                </p>
              </div>

              {/* Synthesis Footer Note */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
                <span>Enterprise Experience + Modern AI</span>
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  Practical Value
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
