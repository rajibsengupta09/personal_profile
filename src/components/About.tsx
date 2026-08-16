import React from 'react';
import {
  Quote,
  Building,
  GitMerge,
  Cpu,
  Layers,
  ArrowRight,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const CAREER_MILESTONES = [
  {
    period: 'Enterprise Foundations',
    company: 'Tata Steel & Quest Syscon',
    role: 'Supply Chain & Financial ERP Lead',
    summary:
      'Gained deep domain knowledge in purchasing, inventory, computerized business processes, and ERP implementation.',
    icon: <Building className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
  },
  {
    period: 'Global Program Leadership',
    company: 'Covansys & Cognizant',
    role: 'Associate Director / Delivery Manager',
    summary:
      'Managed $7M/year portfolios across 15 global accounts and led 80+ FTE organizations executing SAP ERP and QA delivery.',
    icon: <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />,
  },
  {
    period: 'Independent Practice',
    company: 'Independent Consulting',
    role: 'AI Solutions Builder & Advisor',
    summary:
      'Translating 20+ years of enterprise process mastery into agile AI workflow automation, n8n orchestration, and web solutions.',
    icon: <Cpu className="w-4 h-4 text-purple-600 dark:text-purple-400" />,
  },
];

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-indigo-200/60 dark:border-indigo-800/60">
            <span>Career Journey &amp; Philosophy</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            From Enterprise IT to Practical AI
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: The Narrative & Differentiator Quote */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              <p>
                With over 20 years of experience across enterprise IT, ERP consulting, program
                management, and digital transformation, my career has been defined by understanding
                how businesses operate from the inside out.
              </p>
              <p>
                My corporate journey includes hands-on work with <span className="font-semibold text-slate-900 dark:text-white">Tata Steel</span>, <span className="font-semibold text-slate-900 dark:text-white">Quest Syscon</span>, <span className="font-semibold text-slate-900 dark:text-white">Covansys</span>, and <span className="font-semibold text-slate-900 dark:text-white">Cognizant</span> — leading large global delivery programs across Finance, Supply Chain, and mission-critical ERP landscapes.
              </p>
              <p>
                Today, as an independent consultant and builder, I combine this deep enterprise
                foundation with modern AI tools, n8n workflow automation, and rapid web technologies to help small businesses, educators, and professionals deploy practical solutions.
              </p>
            </div>

            {/* Prominent Differentiator Quote Box */}
            <div
              id="about-differentiator-quote"
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border-l-4 border-indigo-600 dark:border-indigo-500 shadow-sm relative"
            >
              <Quote className="w-8 h-8 text-indigo-200 dark:text-indigo-900 absolute top-4 right-4 pointer-events-none" />
              <p className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 italic leading-relaxed mb-3">
                "{PERSONAL_INFO.quote}"
              </p>
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <Check className="w-4 h-4" />
                <span>Core Operating Principle</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Career Journey Pipeline */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <GitMerge className="w-5 h-5 text-indigo-500" />
                <span>The Evolution of Expertise</span>
              </h3>

              <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
                {CAREER_MILESTONES.map((milestone, idx) => (
                  <div key={idx} className="relative pl-10">
                    {/* Step Marker */}
                    <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-indigo-500 flex items-center justify-center shadow-xs">
                      {milestone.icon}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                          {milestone.period}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {milestone.role}
                      </h4>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {milestone.company}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                        {milestone.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Trust Metric */}
              <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-2 text-center">
                <div className="p-2">
                  <div className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                    20+
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Years Exp.
                  </div>
                </div>
                <div className="p-2 border-x border-slate-100 dark:border-slate-800">
                  <div className="font-display font-extrabold text-lg text-indigo-600 dark:text-indigo-400">
                    Enterprise
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Process Rigor
                  </div>
                </div>
                <div className="p-2">
                  <div className="font-display font-extrabold text-lg text-teal-600 dark:text-teal-400">
                    Practical
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    AI Execution
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
