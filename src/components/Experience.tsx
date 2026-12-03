"use client";

import { useState } from 'react';

const experiences = [
  {
    id: "technofuzn-exp",
    company: "TechnoFuzn Experience",
    date: "Jan 2026 – Present",
    title: "Full Stack Developer",
    location: "TechnoFuzn Products Pvt. Ltd.",
    bullets: [
      "Contributed to the development and maintenance of three key applications: TechnoFuzn Website, Cliops Clinic Management Software, and an internal Human Resource Management System (HRMS).",
      "Worked across frontend and backend development, contributing to feature implementation, API integration, database operations, responsive UI development, and application maintenance.",
      "Collaborated with the development team using Git, GitHub, and Jira for version control, task management, code reviews, feature tracking, and team coordination.",
      "Participated in the complete development lifecycle, including requirements analysis, development, debugging, testing, deployment, and production issue resolution.",
      "Worked in an Agile development environment, collaborating with team members to deliver features, resolve issues, and continuously improve application functionality, performance, and user experience."
    ],
    skills: ["REACT.JS", "NEXT.JS", "NODE.JS", "EXPRESS.JS", "TYPESCRIPT", "MONGODB", "POSTGRESQL", "JIRA", "GIT"]
  },
  {
    id: "technofuzn-projects",
    company: "TechnoFuzn Projects",
    date: "Jan 2026 – Present",
    title: "Enterprise Applications",
    location: "TechnoFuzn Products Pvt. Ltd.",
    bullets: [
      "Cliops: Contributed to a full stack clinic management platform covering billing, appointments, patient management, prescriptions, analytics, dental laboratory workflows, and speech to text. Built frontend and backend features, secure REST APIs, JWT authentication, RBAC, database workflows, and React Native mobile functionality.",
      "TechnoFuzn Website: Developed and maintained the company website using Next.js, React.js, TypeScript, and Tailwind CSS. Built dynamic blog functionality, product pages, reusable UI components, responsive layouts, SEO focused content, metadata, and performance improvements.",
      "HRMS: Contributed to a production ready Human Resource Management System using Next.js, Node.js, PostgreSQL, and Prisma. Built employee management, attendance, leave management, analytics, RBAC workflows, automated HR document generation, PDF generation, digital signatures, and reporting dashboards."
    ],
    skills: ["NEXT.JS", "REACT NATIVE", "NODE.JS", "PRISMA", "POSTGRESQL", "MONGODB", "TAILWIND CSS"]
  },
  {
    id: "freelance",
    company: "Freelance Projects",
    date: "2024 – Present",
    title: "Full Stack Developer",
    location: "End-to-End Client Delivery",
    bullets: [
      "Crossing Flow: Built an end-to-end B2B marketing consulting platform from frontend to backend to edge deployment using Next.js, React.js, TypeScript, and Tailwind CSS. Implemented the 3-phase diagnostic methodology, 5 strategic growth pillars, reusable multi-page UI, SEO metadata, analytics, and a serverless Cloudflare Workers + Resend consultation workflow.",
      "Specifly Technologies: Delivered an end-to-end web platform from frontend to backend to production deployment for a Rajkot-based CCTV, security, laptop, and computer sales, installation, AMC, and dealer distribution business. Built product and service showcases, partner brand marquees, site survey and WhatsApp enquiry workflows, local SEO, OpenGraph metadata, and Next.js image optimization."
    ],
    skills: ["NEXT.JS", "REACT", "TYPESCRIPT", "TAILWIND CSS", "CLOUDFLARE WORKERS", "RESEND", "SEO", "DEPLOYMENT"]
  }
];

export function Experience() {
  const [activeTab, setActiveTab] = useState(experiences[0].id);
  const activeExp = experiences.find(e => e.id === activeTab) || experiences[0];

  return (
    <section id="experience" className="bg-[#111215] w-full py-16 md:py-20 lg:py-12 lg:min-h-screen lg:flex lg:items-center px-6 md:px-12 relative overflow-hidden">
      {/* Background glow effects matching the image */}
      <div className="absolute top-0 left-0 w-[40rem] h-[40rem] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-yellow-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[70rem] w-full mx-auto relative z-10 flex flex-col md:flex-row gap-16 lg:gap-32">

        {/* Left Column - Navigation */}
        <div className="w-full md:w-1/3 flex flex-col border-l-0 md:border-r border-white/10 md:pr-12 relative">
          <p className="text-[10px] font-mono font-bold tracking-[0.25em] text-white/50 uppercase mb-12 pt-4">
            EXPERIENCE
          </p>

          <div className="flex flex-row md:flex-col gap-3 md:gap-8 pb-4 md:pb-8 overflow-x-auto w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {experiences.map((exp) => {
              const isActive = activeTab === exp.id;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActiveTab(exp.id)}
                  className={`text-left flex flex-col relative transition-all duration-300 cursor-pointer shrink-0 p-4 md:p-0 rounded-xl md:rounded-none border md:border-0 ${
                    isActive 
                      ? 'border-white/20 bg-white/10 md:bg-transparent md:opacity-100' 
                      : 'border-white/5 bg-white/[0.02] md:bg-transparent opacity-70 hover:opacity-100 md:opacity-40 md:hover:opacity-70'
                  }`}
                >
                  <span className={`text-sm sm:text-base md:text-lg font-bold mb-1 ${isActive ? 'text-white' : 'text-white/80'}`}>
                    {exp.company}
                  </span>
                  <span className="text-[10px] md:text-xs font-mono text-white/60">
                    {exp.date}
                  </span>

                  {/* Active Indicator Line - positions perfectly over the border-r of parent on desktop */}
                  {isActive && (
                    <div className="hidden md:block absolute -right-[49px] top-1/2 -translate-y-1/2 w-[2px] h-[120%] bg-white rounded-full"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="w-full md:w-2/3 flex flex-col pb-12 lg:pb-4 pt-4 md:pt-[4.5rem] lg:pt-8">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
            {activeExp.title}
          </h3>
          <p className="text-white/60 text-sm md:text-base mb-12 lg:mb-[min(3rem,4vh)] font-medium">
            {activeExp.location}
          </p>

          <ul className="flex flex-col gap-6 lg:gap-4 mb-16 lg:mb-[min(4rem,5vh)]">
            {activeExp.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-4 text-white/80 leading-relaxed text-sm md:text-[15px]">
                <span className="text-white/40 mt-1 shrink-0">&rarr;</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3 mt-auto pt-4">
            {activeExp.skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-full border border-white/10 text-white/80 text-[11px] md:text-xs font-mono font-semibold tracking-widest bg-white/[0.04]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
