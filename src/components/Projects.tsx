"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const baseProjects = [
    {
      title: "WHATATOOL",
      subtitle: "AI IMAGE EDITOR SUITE",
      bgColor: "bg-gradient-to-br from-[#1a1c29] via-[#2d2b38] to-[#1e1e24]",
      description: "A premium photo editing suite featuring AI background removal, product shadowing, auto-cropping, and watermarking directly in the browser.",
      tags: ["NEXT.JS", "AI", "REACT", "TAILWIND CSS"],
      link: "https://whatatool.vercel.app/",
      image: "/whatatool.png"
    },
    {
      title: "CLIOPS",
      subtitle: "REAL-TIME CLINIC MANAGEMENT",
      bgColor: "bg-gradient-to-br from-slate-900 via-blue-800 to-blue-600",
      description: "A full-stack Clinic Management System supporting appointment scheduling, patient management, digital prescriptions, billing, and treatment workflows.",
      tags: ["NEXT.JS", "TYPESCRIPT", "NODE.JS", "MONGODB", "REACT NATIVE"],
      link: "https://cliops.in/",
      image: "/cliops.png"
    },
    {
      title: "TECHNOFUZN WEB",
      subtitle: "CORPORATE WEBSITE",
      bgColor: "bg-gradient-to-br from-[#e6cda3] via-[#8c6b4a] to-[#2a1b12]",
      description: "Developed and maintained the company website using Next.js and Tailwind CSS. Implemented dynamic blog functionality, and SEO-focused page layouts.",
      tags: ["NEXT.JS", "REACT", "TAILWIND CSS", "SEO"],
      link: "https://technofuzn.com/",
      image: "/technofuzn.png"
    },
    {
      title: "HRMS",
      subtitle: "INTERNAL HR PLATFORM",
      bgColor: "bg-gradient-to-br from-stone-800 via-neutral-900 to-black",
      description: "An internal production-ready HRMS with RBAC, supporting Admin, Manager, Employee workflows. Implemented digital signature and automated document generation.",
      tags: ["NEXT.JS", "POSTGRESQL", "PRISMA", "NODE.JS"],
      link: "#"
    },
    {
      title: "TATTWADRAW (2D CONVERTER)",
      subtitle: "AI CONVERSION TOOL",
      bgColor: "bg-gradient-to-br from-[#0c2e26] via-[#123d32] to-[#081f19]",
      description: "A project that leverages AI models to intelligently convert standard images into 2D formats. Click to see the live demonstration on LinkedIn.",
      tags: ["AI", "MACHINE LEARNING", "NEXT.JS"],
      link: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7334898282994753537",
      image: "/tattwadraw_presentation.jpg"
    }
  ];

  // Duplicate to make the slider flow better without empty spaces
  const projects = [...baseProjects, ...baseProjects];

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
    <section id="work" className="bg-[#0a0a0a] w-full h-[calc(100dvh-5rem)] flex flex-col justify-center overflow-hidden border-y border-white/10 pt-4 pb-8 md:pb-12">
      <div className="w-full max-w-[100rem] mx-auto relative z-10 px-4 md:px-12 flex flex-col h-full">
        
        <div className="text-center w-full mx-auto mb-4 md:mb-6 px-4 shrink-0">
          <p className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-2">Selected Work</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight mb-2 text-white leading-tight whitespace-nowrap">
            Work that makes the case.
          </h2>
          <p className="text-white/60 text-sm md:text-base max-w-2xl mx-auto whitespace-normal">
            Each project highlights the engineering problems solved rather than just listing the technologies used.
          </p>
        </div>
        
        {/* 3D Carousel Container */}
        <div className="relative flex-1 w-full max-w-7xl mx-auto flex items-center justify-center [perspective:2000px] min-h-[300px]">
          {projects.map((project, idx) => {
            const style = getCardStyle(idx);
            
            return (
              <div 
                key={idx} 
                className="absolute w-full max-w-[90%] sm:max-w-[80%] md:max-w-[70%] lg:max-w-[800px] aspect-square md:aspect-auto md:h-full flex items-center justify-center"
                style={style}
              >
                {/* The Project Card */}
                <div className="group/card relative bg-white border border-black/5 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden flex flex-col h-full shadow-[0_4px_40px_rgba(0,0,0,0.4)] w-full hover:scale-[0.98] transition-transform duration-500">
                  
                  {/* Top Mockup Area */}
                  <div className={`${project.bgColor} pt-8 md:pt-12 flex-1 flex justify-center overflow-hidden relative rounded-t-[2rem] md:rounded-t-[2.5rem]`}>
                    <div className="w-[85%] h-[95%] absolute -bottom-4 md:-bottom-6 bg-[#fafafa] rounded-t-xl md:rounded-t-2xl shadow-2xl border border-black/10 flex flex-col transform transition-all duration-700 origin-bottom-right -rotate-2 translate-y-2 group-hover/card:rotate-0 group-hover/card:translate-y-0 overflow-hidden">
                      <div className="h-8 md:h-10 border-b border-black/5 flex items-center px-4 gap-1.5 bg-white shrink-0">
                        <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-[#ff5f56]"></div>
                        <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-[#ffbd2e]"></div>
                        <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-[#27c93f]"></div>
                      </div>
                      <div className="flex-1 w-full bg-white relative">
                        {project.image ? (
                          project.link && project.link !== "#" ? (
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
                  <div className="p-4 md:p-8 shrink-0 flex flex-col bg-white z-10">
                    <div className="flex justify-between items-start mb-2 md:mb-4">
                      <h3 className="text-lg md:text-xl font-medium text-primary tracking-tight">{project.title}</h3>
                      {project.link && project.link !== "#" && (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-1.5 md:p-2 border border-black/10 rounded-full hover:bg-black hover:text-white transition-colors text-primary duration-300 cursor-pointer">
                          <ArrowUpRight size={16} strokeWidth={2} />
                        </a>
                      )}
                    </div>
                    
                    <p className="text-secondary text-xs md:text-sm leading-relaxed mb-4 md:mb-8 hidden sm:block">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1.5 md:gap-2">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-1 md:px-3 md:py-1.5 bg-black/[0.03] text-secondary text-[8px] md:text-[10px] font-semibold tracking-wider rounded-full border border-black/5">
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
        <div className="relative z-[60] flex items-center justify-center gap-4 md:gap-6 mt-12 md:mt-10 shrink-0">
          <button 
            onClick={prevSlide}
            className="w-12 h-10 md:w-16 md:h-12 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center text-white hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft size={20} className="md:w-6 md:h-6" strokeWidth={2.5} />
          </button>
          <button 
            onClick={nextSlide}
            className="w-12 h-10 md:w-16 md:h-12 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center text-white hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight size={20} className="md:w-6 md:h-6" strokeWidth={2.5} />
          </button>
        </div>

      </div>
    </section>
  );
}
