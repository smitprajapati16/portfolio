"use client";

import { ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';

export function Cta() {
  const email = "smitprajapati1607@gmail.com";
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

  return (
    <section id="contact" className="relative py-32 md:py-48 lg:py-16 px-6 md:px-12 w-full overflow-hidden flex flex-col items-center justify-center min-h-[70vh] lg:min-h-[85vh]">
      
      {/* Subtle Glow Behind Text to match the reference image */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-[radial-gradient(circle,rgba(220,245,164,0.4)_0%,transparent_60%)] opacity-80 blur-3xl z-0 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto">
        <p className="text-[10px] md:text-xs font-mono font-semibold tracking-[0.2em] uppercase text-secondary/80 mb-6">
          Have a project, role or idea?
        </p>
        
        <h2 className="text-[2.8rem] sm:text-[clamp(3.25rem,10vw,5rem)] md:text-[clamp(4rem,10.5vw,7rem)] lg:text-[clamp(4.25rem,min(13vh,10.5vw),9rem)] font-medium leading-[0.95] tracking-tighter text-primary mb-12 lg:mb-[min(3rem,5vh)] flex flex-col items-center">
          <span>LET'S MAKE</span>
          <span className="flex flex-col sm:flex-row items-center sm:items-baseline gap-0 sm:gap-4 md:gap-8">
            SOMETHING <span className="font-serif italic lowercase tracking-normal sm:-ml-2 md:-ml-4">great.</span>
          </span>
        </h2>
        
        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4">
          <a 
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex h-[52px] w-48 rounded-full bg-primary p-[4px] hover:scale-105 active:scale-95 transition-transform shadow-xl group cursor-pointer"
          >
            <span className="relative flex h-full w-full overflow-hidden rounded-full p-[1.5px]">
              <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(255,255,255,0)_0%,#ffffff_50%,rgba(255,255,255,0)_100%)]" />
              <span className="relative flex h-full w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-xs font-bold tracking-[0.1em] text-white transition-all group-hover:bg-primary/90">
                EMAIL ME 
                <ArrowUpRight size={16} strokeWidth={2.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </span>
          </a>
          
          <a 
            href="https://www.linkedin.com/in/smitprajapati1607/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 bg-white/50 backdrop-blur-sm border border-black/10 text-primary px-8 py-4 rounded-full text-xs font-bold tracking-[0.1em] hover:bg-[#0a66c2] hover:text-white hover:border-black/20 hover:scale-105 active:scale-95 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.05)] w-48 justify-center cursor-pointer"
          >
            <LinkedinIcon size={16} strokeWidth={2.5} />
            LINKEDIN 
          </a>
          
          <a 
            href="https://github.com/smitprajapati16"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 bg-white/50 backdrop-blur-sm border border-black/10 text-primary px-8 py-4 rounded-full text-xs font-bold tracking-[0.1em] hover:bg-[#24292e] hover:text-white hover:border-black/20 hover:scale-105 active:scale-95 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.05)] w-48 justify-center cursor-pointer"
          >
            <GithubIcon size={16} strokeWidth={2.5} />
            GITHUB 
          </a>
        </div>
      </div>

    </section>
  );
}
