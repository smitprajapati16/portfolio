"use client";

import { motion } from 'framer-motion';
import { useRef, useState } from 'react';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
    ]
  },
  {
    title: "Frontend",
    skills: [
      { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
      { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Recoil", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" }, 
      { name: "TailwindCSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
      { name: "REST APIs", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
    ]
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
      { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
      { name: "Prisma ORM", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg" },
    ]
  },
  {
    title: "Tools",
    skills: [
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
      { name: "Jira", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg" },
      { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
      { name: "Thunder Client", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
    ]
  }
];

function SkillCard({ category, index }: { category: typeof skillCategories[0], index: number }) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      className="relative flex flex-col items-start p-8 rounded-[2.5rem] border border-black/[0.08] bg-white/40 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.04)] overflow-hidden group"
    >
      {/* Spotlight Effect */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(0,0,0,0.04), transparent 40%)`,
        }}
      />
      
      {/* Border Glow Effect */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100 mix-blend-overlay rounded-[2.5rem]"
        style={{
          opacity,
          background: `radial-gradient(300px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.8), transparent 40%)`,
        }}
      />

      <h3 className="text-xl font-bold text-primary mb-10 tracking-tight relative z-10">{category.title}</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-4 w-full relative z-10">
        {category.skills.map((skill, i) => (
          <motion.div 
            key={i} 
            className="flex items-center gap-4 group/skill cursor-default"
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <div className="w-12 h-12 flex items-center justify-center bg-white/80 rounded-2xl shadow-sm border border-black/5 group-hover/skill:border-black/15 group-hover/skill:shadow-md transition-all duration-300 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-white to-black/[0.02] opacity-0 group-hover/skill:opacity-100 transition-opacity"></div>
              
              {/* Floating Animation for Icons */}
              <motion.img 
                src={skill.icon} 
                alt={skill.name} 
                className="w-6 h-6 object-contain relative z-10" 
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
              />
            </div>
            <span className="text-sm font-bold text-secondary/80 group-hover/skill:text-primary transition-colors tracking-wide">
              {skill.name}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section className="w-full max-w-[90rem] mx-auto px-6 md:px-12 py-24 lg:py-12 lg:min-h-screen lg:flex lg:flex-col lg:justify-center relative z-10">
      
      <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-12 lg:mb-[min(4rem,5vh)] gap-6 lg:gap-8">
        <div className="flex flex-col items-start max-w-2xl">
          <p className="text-[10px] font-mono font-bold tracking-[0.25em] text-secondary/50 uppercase mb-4 lg:mb-4">
            CAPABILITIES
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,5.5vh,3.75rem)] font-medium tracking-tighter text-primary leading-[1.1]">
            A robust tech stack <br className="hidden sm:block" />
            <span className="font-serif italic text-black/40">engineered for scale.</span>
          </h2>
        </div>
        <p className="text-secondary/70 font-medium text-sm md:text-base max-w-sm lg:text-right pb-2">
          Leveraging modern frameworks and tools to build fast, reliable, and highly scalable applications from the ground up.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 relative">
        {skillCategories.map((category, index) => (
          <SkillCard key={index} category={category} index={index} />
        ))}
      </div>
    </section>
  );
}
