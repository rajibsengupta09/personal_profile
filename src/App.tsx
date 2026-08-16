import React from 'react';
import { ThemeProvider } from './components/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WhatIDo } from './components/WhatIDo';
import { AITechnology } from './components/AITechnology';
import { Experience } from './components/Experience';
import { SelectedProjects } from './components/SelectedProjects';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { ServicesConsulting } from './components/ServicesConsulting';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200 selection:bg-indigo-500 selection:text-white">
        {/* Sticky Header Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="flex-1">
          <Hero />
          <About />
          <WhatIDo />
          <AITechnology />
          <Experience />
          <SelectedProjects />
          <WhyWorkWithMe />
          <ServicesConsulting />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </ThemeProvider>
  );
}
