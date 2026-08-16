import React, { useState } from 'react';
import {
  ArrowRight,
  Sparkles,
  Layers,
  Workflow,
  Globe,
  ExternalLink,
  Cpu,
  CheckCircle2,
} from 'lucide-react';
import { SELECTED_PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { ProjectModal } from './ProjectModal';

export const SelectedProjects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="py-20 md:py-28 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-indigo-200/60 dark:border-indigo-800/60">
            <span>Portfolio &amp; Implementations</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Selected Projects
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-base max-w-2xl">
            Selected initiatives demonstrating practical AI integration, automated business workflows, and modern web application development.
          </p>
        </div>

        {/* 3 Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SELECTED_PROJECTS.map((project, index) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Abstract Visual Header */}
              <div className="h-48 bg-gradient-to-br from-slate-50 to-indigo-50/40 dark:from-slate-850 dark:to-slate-800/80 p-6 flex flex-col justify-between relative border-b border-slate-100 dark:border-slate-800 overflow-hidden">
                {/* Decorative background grid pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

                {/* Card Top Pill */}
                <div className="flex items-center justify-between z-10">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white/90 dark:bg-slate-900/90 text-indigo-700 dark:text-indigo-300 shadow-xs border border-slate-200/60 dark:border-slate-700">
                    <Sparkles className="w-3 h-3 text-indigo-500" />
                    <span>{project.badge}</span>
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">
                    0{index + 1}
                  </span>
                </div>

                {/* Abstract Interactive Graphic Representation */}
                <div className="z-10 flex items-center justify-center py-2">
                  {index === 0 && (
                    <div className="w-full max-w-[200px] h-16 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-indigo-200/60 dark:border-indigo-900/60 p-2.5 shadow-xs flex flex-col justify-between group-hover:scale-105 transition-transform">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-rose-400" />
                        <div className="w-2 h-2 rounded-full bg-amber-400" />
                        <div className="w-2 h-2 rounded-full bg-emerald-400" />
                        <div className="h-2 w-16 bg-slate-200 dark:bg-slate-700 rounded-sm ml-2" />
                      </div>
                      <div className="flex gap-2">
                        <div className="h-4 w-12 bg-indigo-100 dark:bg-indigo-950 rounded-sm" />
                        <div className="h-4 w-20 bg-slate-100 dark:bg-slate-800 rounded-sm" />
                      </div>
                    </div>
                  )}

                  {index === 1 && (
                    <div className="w-full max-w-[200px] h-16 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-purple-200/60 dark:border-purple-900/60 p-2.5 shadow-xs flex items-center justify-between group-hover:scale-105 transition-transform">
                      <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400">
                        <Workflow className="w-4 h-4" />
                      </div>
                      <div className="h-0.5 w-8 bg-dashed bg-purple-300 dark:bg-purple-700" />
                      <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                        <Globe className="w-4 h-4" />
                      </div>
                    </div>
                  )}

                  {index === 2 && (
                    <div className="w-full max-w-[200px] h-16 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-teal-200/60 dark:border-teal-900/60 p-2.5 shadow-xs flex items-center justify-around group-hover:scale-105 transition-transform">
                      <div className="w-3 h-3 rounded-full bg-teal-400 animate-ping" />
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] font-mono font-bold text-teal-600 dark:text-teal-400">
                          n8n + LLM
                        </span>
                        <div className="h-1 w-16 bg-teal-200 dark:bg-teal-800 rounded-full mt-1" />
                      </div>
                      <div className="w-3 h-3 rounded-full bg-teal-500" />
                    </div>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100 dark:border-slate-800 mb-5">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Interactive Details CTA */}
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors">
                    <span>View Architecture Breakdown</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
