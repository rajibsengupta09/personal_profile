import React from 'react';
import {
  Building2,
  Target,
  Layers,
  Wrench,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { WHY_WORK_WITH_ME } from '../data/portfolioData';

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Target: <Target className="w-6 h-6 text-purple-600 dark:text-purple-400" />,
  Layers: <Layers className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
  Wrench: <Wrench className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
};

export const WhyWorkWithMe: React.FC = () => {
  return (
    <section id="why-me" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Distinctive Section Banner Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-indigo-200/60 dark:border-indigo-800/60">
            <span>Value Proposition</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Technology Experience Meets Business Understanding
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-base max-w-2xl">
            Why enterprise leadership paired with modern, hands-on AI building provides a unique advantage for your initiatives.
          </p>
        </div>

        {/* 4 Pillars in Distinctive 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {WHY_WORK_WITH_ME.map((item, index) => (
            <div
              key={item.id}
              id={`why-me-card-${item.id}`}
              className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700 shadow-xs">
                    {PILLAR_ICONS[item.iconName] || <Sparkles className="w-6 h-6 text-indigo-500" />}
                  </div>
                  <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/70 px-3 py-1 rounded-full border border-indigo-200/50 dark:border-indigo-800">
                    {item.subtitle}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Key Pillars Checklist */}
              <div className="space-y-2.5 pt-5 border-t border-slate-100 dark:border-slate-800">
                {item.keyPillars.map((pillar, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
