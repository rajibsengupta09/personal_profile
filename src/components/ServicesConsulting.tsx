import React from 'react';
import {
  Sparkles,
  ArrowRight,
  CheckCircle,
  MessageSquare,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import { CONSULTING_SERVICES } from '../data/portfolioData';

export const ServicesConsulting: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const navOffset = 80;
      const pos = el.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top: pos, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="consulting"
      className="py-20 md:py-28 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-indigo-200/60 dark:border-indigo-800/60">
            <span>Engagement Offerings</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            How I Can Help
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-base max-w-2xl">
            Flexible consulting and implementation packages tailored to small businesses, professionals, and enterprise teams.
          </p>
        </div>

        {/* Structured 10 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {CONSULTING_SERVICES.map((offering) => (
            <div
              key={offering.id}
              id={`offering-${offering.id}`}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {offering.category}
                  </span>
                  {offering.badge && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800">
                      {offering.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                  {offering.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {offering.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Pragmatic Delivery</span>
                <button
                  onClick={scrollToContact}
                  className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Prominent CTA Box */}
        <div
          id="consulting-cta-box"
          className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 border border-indigo-700/50 relative overflow-hidden"
        >
          {/* Subtle background element */}
          <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-800/60 border border-indigo-600/50 text-indigo-200 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
              <span>Direct Collaboration</span>
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-white tracking-tight">
              Have a business problem you'd like to solve with technology?
            </h3>
            <p className="text-indigo-200 text-xs sm:text-sm max-w-xl">
              Let's discuss how practical AI, workflow automation, or modern web development can streamline your operations.
            </p>
          </div>

          <button
            id="consulting-cta-talk-btn"
            onClick={scrollToContact}
            className="shrink-0 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-white hover:bg-slate-100 active:bg-slate-200 shadow-md transition-all duration-200 hover:scale-105"
          >
            <MessageSquare className="w-4 h-4 text-indigo-600" />
            <span>Let's Talk</span>
          </button>
        </div>
      </div>
    </section>
  );
};
