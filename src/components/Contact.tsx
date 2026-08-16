import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  Send,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const generateMailto = () => {
    const encodedSubject = encodeURIComponent(
      subject.trim() || 'Consulting Inquiry / AI Solution Collaboration'
    );
    const encodedBody = encodeURIComponent(
      message.trim() ||
        `Hi Rajib,\n\nI'd like to discuss a practical AI / workflow automation / web project with you.\n\nBest regards,`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${encodedSubject}&body=${encodedBody}`;
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-indigo-200/60 dark:border-indigo-800/60">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Get In Touch</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
              Let's Build Something Practical
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Whether you're looking to automate a repetitive process, build a modern website,
              experiment with AI, or digitally enable your business, I'd be happy to explore the
              opportunity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Direct Communication Cards */}
            <div className="md:col-span-5 space-y-4 flex flex-col justify-between">
              {/* Email Card */}
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <button
                    id="contact-copy-email-btn"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-400" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Direct Email
                  </h3>
                  <a
                    id="contact-email-link"
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-medium text-sm sm:text-base text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 break-all transition-colors block mt-0.5"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>

                <a
                  id="contact-btn-email-me"
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Me Directly</span>
                </a>
              </div>

              {/* LinkedIn Card */}
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <span className="text-xs text-slate-400">Professional Profile</span>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    LinkedIn Network
                  </h3>
                  <p className="font-medium text-sm sm:text-base text-slate-900 dark:text-white mt-0.5">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {PERSONAL_INFO.linkedinDisplay}
                  </p>
                </div>

                <a
                  id="contact-btn-linkedin"
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-blue-600" />
                  <span>Connect on LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 ml-1" />
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Direct Email Composer (Client-side Mailto helper) */}
            <div className="md:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-indigo-500" />
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      Quick Message Composer
                    </h3>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">No backend required</span>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Fill in your project topic below to instantly open your email client with your message pre-populated:
                </p>

                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="inquiry-subject"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                    >
                      Subject / Topic
                    </label>
                    <input
                      id="inquiry-subject"
                      type="text"
                      placeholder="e.g. Workflow Automation for Small Business"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                    >
                      Your Note or Question
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      placeholder="Tell me a bit about what you'd like to automate or build..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
                <a
                  id="contact-send-mail-client-btn"
                  href={generateMailto()}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 shadow-sm transition-all duration-150"
                >
                  <Send className="w-4 h-4" />
                  <span>Launch Email Draft to Rajib</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
