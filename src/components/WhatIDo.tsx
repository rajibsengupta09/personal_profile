import React from 'react';
import {
  BrainCircuit,
  Workflow,
  CodeXml,
  Sparkles,
  Megaphone,
  TrendingUp,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import { SERVICE_CARDS } from '../data/portfolioData';

const ICON_MAP: Record<string, React.ReactNode> = {
  BrainCircuit: <BrainCircuit className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
  Workflow: <Workflow className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  CodeXml: <CodeXml className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
  Sparkles: <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />,
  Megaphone: <Megaphone className="w-6 h-6 text-rose-600 dark:text-rose-400" />,
  TrendingUp: <TrendingUp className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
};

export const WhatIDo: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const navOffset = 80;
      const pos = el.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top: pos, behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-indigo-200/60 dark:border-indigo-800/60">
            <span>Capabilities &amp; Solutions</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            What I Do
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-base max-w-2xl">
            Bridging operational domain knowledge with practical, cutting-edge AI and automation technologies to solve real-world problems.
          </p>
        </div>

        {/* 6 Elegant Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_CARDS.map((service, index) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="group p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700/60 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header Icon + Number */}
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700 group-hover:scale-110 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/40 transition-all duration-300">
                    {ICON_MAP[service.iconName] || <BrainCircuit className="w-6 h-6 text-indigo-600" />}
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-400 dark:text-slate-600">
                    0{index + 1}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800 mb-6">
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                      <CheckCircle className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action */}
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors focus:outline-hidden"
              >
                <span>Discuss this service</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
