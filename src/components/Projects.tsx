"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { projectsData } from '@/data/projects';

export function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Duplicate to make the slider flow better without empty spaces
  const projects = [...projectsData, ...projectsData];

  // Carousel auto-rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [projects.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const getCardStyle = (index: number) => {
    const N = projects.length;
    let dist = (index - currentIndex) % N;
    if (dist > N / 2) dist -= N;
    if (dist < -N / 2) dist += N;
    
    // Hide the furthest item to prevent ugly cross-fading overlaps
    if (Math.abs(dist) >= 3) {
       return {
        transform: `translateX(0%) scale(0.4) rotateY(0deg)`,
        opacity: 0,
        zIndex: 0,
        pointerEvents: 'none' as const,
        transition: 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)'
      };
    }

    const absDist = Math.abs(dist);
    const scale = 1 - absDist * 0.2; 
    const rotateY = dist * -30; 
    const translateX = dist * 55; 
    const zIndex = 50 - absDist * 10;
    const opacity = absDist === 0 ? 1 : absDist === 1 ? 0.6 : 0.2; 
    const filter = absDist === 0 ? 'blur(0px)' : `blur(${absDist * 2}px)`;

    return {
      transform: `translateX(${translateX}%) scale(${scale}) rotateY(${rotateY}deg)`,
      opacity: opacity,
      zIndex: zIndex,
      filter: filter,
      transition: 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)',
      pointerEvents: absDist === 0 ? 'auto' as const : 'none' as const,
    };
  };

  return (
    <section id="work" className="bg-[#0a0a0a] w-full min-h-[calc(100vh-5rem)] flex flex-col justify-center overflow-hidden border-y border-white/10 py-6 md:py-8">
      <div className="w-full max-w-[100rem] mx-auto relative z-10 px-4 md:px-12 flex flex-col items-center justify-center my-auto">
        
        <div className="text-center w-full mx-auto mb-3 md:mb-5 px-4 shrink-0">
          <p className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-1.5">Selected Work</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight mb-1.5 text-white leading-tight whitespace-nowrap">
            Work that makes the case.
          </h2>
          <p className="text-white/60 text-xs sm:text-sm md:text-base max-w-2xl mx-auto whitespace-normal">
            Each project highlights the engineering problems solved rather than just listing the technologies used.
          </p>
        </div>
        
        {/* 3D Carousel Container */}
        <div className="relative w-full max-w-7xl mx-auto flex items-center justify-center [perspective:2000px] h-[400px] sm:h-[450px] md:h-[490px] lg:h-[min(520px,58vh)]">
          {projects.map((project, idx) => {
            const style = getCardStyle(idx);
            
            return (
              <div 
                key={idx} 
                className="absolute w-full max-w-[90%] sm:max-w-[82%] md:max-w-[680px] lg:max-w-[760px] h-full flex items-center justify-center"
                style={style}
              >
                {/* The Project Card */}
                <div className="group/card relative bg-white border border-black/5 rounded-[1.75rem] md:rounded-[2.25rem] overflow-hidden flex flex-col h-full shadow-[0_4px_40px_rgba(0,0,0,0.4)] w-full hover:scale-[0.98] transition-transform duration-500">
                  
                  {/* Top Area: Preview Mockup */}
                  <div className={`${project.bgColor} pt-5 md:pt-7 flex-1 min-h-0 flex justify-center overflow-hidden relative rounded-t-[1.75rem] md:rounded-t-[2.25rem]`}>
                    <div className="w-[88%] h-[94%] absolute -bottom-3 md:-bottom-4 bg-[#fafafa] rounded-t-xl md:rounded-t-2xl shadow-2xl border border-black/10 flex flex-col transform transition-all duration-700 origin-bottom-right -rotate-2 translate-y-2 group-hover/card:rotate-0 group-hover/card:translate-y-0 overflow-hidden">
                      <div className="h-7 md:h-8 border-b border-black/5 flex items-center px-3.5 gap-1.5 bg-white shrink-0">
                        <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-[#ff5f56]"></div>
                        <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-[#ffbd2e]"></div>
                        <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-[#27c93f]"></div>
                      </div>
                      <div className="flex-1 w-full bg-white relative overflow-hidden">
                        {project.image ? (
                          project.embedUrl ? (
                            <Link href={`/case-study/${project.slug}`} className="block w-full h-full cursor-pointer">
                              <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top" />
                            </Link>
                          ) : project.link && project.link !== "#" ? (
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="block w-full h-full cursor-pointer">
                              <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top" />
                            </a>
                          ) : (
                            <div className="block w-full h-full">
                              <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top" />
                            </div>
                          )
                        ) : (
                          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                            <span className="text-gray-400 text-sm font-medium tracking-widest">NO PREVIEW</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom Content Area */}
                  <div className="p-4 sm:p-5 md:p-6 shrink-0 flex flex-col bg-white z-10">
                    <div className="flex justify-between items-center mb-1.5 sm:mb-2 gap-2">
                      <h3 className="text-base sm:text-lg md:text-xl font-medium text-primary tracking-tight truncate">{project.title}</h3>
                      
                      {/* Action Buttons: Case Study Page Link + View Live */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <Link
                          href={`/case-study/${project.slug}`}
                          className="px-2.5 py-1 text-[10px] sm:text-xs font-semibold rounded-full border border-black/10 bg-black/[0.04] text-primary hover:bg-black/10 transition-all cursor-pointer flex items-center gap-1 shadow-sm active:scale-95"
                        >
                          <BookOpen size={12} strokeWidth={2} />
                          <span>Case Study</span>
                        </Link>

                        {project.embedUrl ? null : project.link && project.link !== "#" ? (
                          <a 
                            href={project.link} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="px-2.5 py-1 text-[10px] sm:text-xs font-semibold rounded-full bg-primary text-white hover:bg-primary/90 transition-all cursor-pointer flex items-center gap-1 shadow-sm hover:scale-105 active:scale-95"
                          >
                            <span>View Live</span>
                            <ArrowUpRight size={12} strokeWidth={2.5} />
                          </a>
                        ) : (
                          <span className="px-2.5 py-1 text-[10px] sm:text-xs font-semibold rounded-full bg-black/[0.03] text-secondary/60 border border-black/5 cursor-default">
                            Internal
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-secondary text-xs md:text-[13px] leading-relaxed mb-3 sm:mb-4 hidden sm:line-clamp-2">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="px-2.5 py-1 bg-black/[0.03] text-secondary text-[8px] md:text-[9px] font-semibold tracking-wider rounded-full border border-black/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Navigation Controls */}
        <div className="relative z-[60] flex items-center justify-center gap-4 md:gap-6 mt-4 md:mt-6 shrink-0">
          <button 
            onClick={prevSlide}
            aria-label="Previous Project"
            className="w-11 h-9 md:w-14 md:h-11 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center text-white hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft size={18} className="md:w-5 md:h-5" strokeWidth={2.5} />
          </button>
          <button 
            onClick={nextSlide}
            aria-label="Next Project"
            className="w-11 h-9 md:w-14 md:h-11 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center text-white hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight size={18} className="md:w-5 md:h-5" strokeWidth={2.5} />
          </button>
        </div>

      </div>
    </section>
  );
}
