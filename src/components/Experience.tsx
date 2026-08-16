import React, { useState } from 'react';
import {
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronUp,
  Building2,
  CheckCircle2,
  Tag,
} from 'lucide-react';
import { EXPERIENCE_ROLES } from '../data/portfolioData';

export const Experience: React.FC = () => {
  // Keep first two expanded by default for immediate richness
  const [expandedIds, setExpandedIds] = useState<string[]>(['cognizant', 'covansys']);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => {
    setExpandedIds(EXPERIENCE_ROLES.map((r) => r.id));
  };

  const collapseAll = () => {
    setExpandedIds([]);
  };

  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-indigo-200/60 dark:border-indigo-800/60">
              <span>Enterprise Track Record</span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
              Selected Experience
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-base max-w-2xl">
              20+ years leading mission-critical IT delivery, ERP implementation, and enterprise program governance.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="experience-expand-all"
              onClick={expandAll}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors"
            >
              Expand All
            </button>
            <button
              id="experience-collapse-all"
              onClick={collapseAll}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Timeline Container */}
        <div className="space-y-6 relative before:absolute before:inset-0 before:left-5 md:before:left-8 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
          {EXPERIENCE_ROLES.map((role) => {
            const isExpanded = expandedIds.includes(role.id);

            return (
              <div
                key={role.id}
                id={`experience-item-${role.id}`}
                className="relative pl-12 md:pl-20 transition-all duration-200"
              >
                {/* Timeline Node Icon */}
                <div className="absolute left-2 md:left-5 top-5 -translate-x-1/2 w-8 h-8 rounded-xl bg-white dark:bg-slate-900 border-2 border-indigo-500 flex items-center justify-center shadow-xs z-10">
                  <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>

                {/* Role Card */}
                <div className="p-6 md:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200">
                  {/* Card Header & Expand Toggle */}
                  <div
                    onClick={() => toggleExpand(role.id)}
                    className="cursor-pointer flex items-start justify-between gap-4 select-none"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-display font-bold text-lg md:text-xl text-slate-900 dark:text-white">
                          {role.company}
                        </span>
                        {role.duration && (
                          <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800">
                            {role.duration}
                          </span>
                        )}
                      </div>

                      <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                        {role.role}
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 pt-0.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{role.period}</span>
                      </div>
                    </div>

                    <button
                      aria-label={isExpanded ? 'Collapse role' : 'Expand role'}
                      className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 shrink-0 transition-colors"
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-indigo-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  {/* Summary */}
                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {role.summary}
                  </p>

                  {/* Expandable Highlights */}
                  {isExpanded && (
                    <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 space-y-4 animate-in fade-in duration-200">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                          Key Responsibilities &amp; Impact
                        </h4>
                        <div className="space-y-2">
                          {role.highlights.map((highlight, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                            >
                              <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                              <span className="leading-normal">{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Domain / Tech tags */}
                      <div className="pt-2">
                        <div className="flex flex-wrap gap-1.5">
                          {role.technologies.map((tech, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700"
                            >
                              <Tag className="w-3 h-3 text-slate-400" />
                              <span>{tech}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
