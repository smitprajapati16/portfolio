import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { projectsData, getProjectBySlug } from "@/data/projects";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Target, Cpu, Layers, Sparkles, Compass } from "lucide-react";
import type { Metadata } from "next";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study | Smit Prajapati`,
    description: project.caseStudy.overview,
  };
}

function getDisplayDomain(link: string | undefined, slug: string): string {
  if (!link || link === "#" || slug === "hrms" || slug === "tattwadraw") {
    return slug;
  }
  try {
    return new URL(link).hostname.replace(/^www\./, "");
  } catch {
    return slug;
  }
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  // Find next project for sequential navigation
  const currentIndex = projectsData.findIndex((p) => p.slug === project.slug);
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <main suppressHydrationWarning className="min-h-screen flex flex-col justify-between relative selection:bg-black/10 selection:text-primary">
      {/* Portfolio Ambient Light Background */}
      <div className="bg-glow-container fixed top-0 left-0 w-full h-full -z-10 pointer-events-none">
        <div className="glow-green"></div>
        <div className="glow-blue"></div>
        <div className="glow-orange"></div>
      </div>

      <Navbar />

      <article className="pt-28 sm:pt-36 pb-24 w-full max-w-[84rem] mx-auto px-5 sm:px-8 md:px-12 relative z-10 flex flex-col flex-1">
        {/* Navigation Breadcrumb / Back Link */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-secondary/80 hover:text-primary transition-all group bg-white/70 hover:bg-white backdrop-blur-md px-4 py-2 rounded-full border border-black/[0.08] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-sm"
          >
            <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Projects</span>
          </Link>
        </div>

        {/* ========================================================
            SECTION 01: PROJECT OVERVIEW (Editorial Two-Column Grid)
           ======================================================== */}
        <section aria-label="Project Overview" className="mb-14 sm:mb-20">
          <div className="bg-white/80 backdrop-blur-md border border-black/[0.08] rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.03)] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Editorial Information */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                <div>
                  {/* Section Index & Badges */}
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-secondary/70 uppercase">
                      01 / OVERVIEW
                    </span>
                    <span className="text-secondary/40 font-mono text-xs">·</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-black/[0.04] text-primary border border-black/[0.06] text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase">
                      {project.caseStudy.categoryLabel || project.subtitle}
                    </span>
                    {project.caseStudy.statusLabel && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-800 border border-emerald-500/20 text-[10px] font-mono font-bold tracking-wider uppercase flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        {project.caseStudy.statusLabel}
                      </span>
                    )}
                  </div>

                  {/* Project Title */}
                  <h1 className="text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-primary leading-[1.08] mb-4">
                    {project.title}
                  </h1>

                  {/* Meta Details (Organization, Platforms) */}
                  {(project.caseStudy.organization || project.caseStudy.projectType || project.caseStudy.platforms) && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 pb-4 text-xs font-mono text-secondary/70 border-b border-black/[0.06]">
                      {project.caseStudy.organization && (
                        <span><strong className="text-primary font-semibold">Org:</strong> {project.caseStudy.organization}</span>
                      )}
                      {project.caseStudy.projectType && (
                        <span><strong className="text-primary font-semibold">Type:</strong> {project.caseStudy.projectType}</span>
                      )}
                      {project.caseStudy.platforms && (
                        <span><strong className="text-primary font-semibold">Platforms:</strong> {project.caseStudy.platforms}</span>
                      )}
                    </div>
                  )}

                  {/* Editorial Description */}
                  <p className="text-base sm:text-lg text-secondary/90 leading-relaxed font-normal pt-4">
                    {project.caseStudy.overview}
                  </p>
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {project.embedUrl ? (
                    <span className="bg-black/[0.04] text-secondary border border-black/[0.08] px-5 py-2.5 rounded-full text-xs font-mono font-semibold tracking-wider uppercase">
                      Embedded Video Demo
                    </span>
                  ) : project.link && project.link !== "#" ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#141416] text-white px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-black hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-[0_4px_16px_rgba(0,0,0,0.1)] inline-flex items-center gap-2 group cursor-pointer"
                    >
                      <span>View Live Project</span>
                      <ArrowUpRight size={14} strokeWidth={2.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  ) : (
                    <span className="bg-black/[0.04] text-secondary border border-black/[0.08] px-5 py-2.5 rounded-full text-xs font-mono font-semibold tracking-wider uppercase">
                      Internal / Enterprise Tool
                    </span>
                  )}

                  <Link
                    href="/#work"
                    className="border border-black/[0.12] bg-white text-primary px-5 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-black/[0.02] hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-sm cursor-pointer"
                  >
                    All Work
                  </Link>
                </div>
              </div>

              {/* Right Column: Studio Mockup Representation */}
              <div className="lg:col-span-6 w-full">
                {project.embedUrl || project.image ? (
                  <div className="relative rounded-2xl sm:rounded-[1.75rem] bg-[#f5f5f7] border border-black/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden group">
                    {/* Window Title Bar */}
                    <div className="h-8 border-b border-black/[0.06] bg-white flex items-center justify-between px-3.5">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-[#ff5f56]"></div>
                        <div className="w-2 h-2 rounded-full bg-[#ffbd2e]"></div>
                        <div className="w-2 h-2 rounded-full bg-[#27c93f]"></div>
                      </div>
                      <span className="text-[10px] font-mono text-secondary/60 tracking-wider">
                        {getDisplayDomain(project.link, project.slug)}
                      </span>
                      <div className="w-8"></div>
                    </div>

                    {/* Mockup Surface */}
                    {project.embedUrl ? (
                      <div className="relative w-full aspect-[16/10] bg-white overflow-hidden">
                        <iframe
                          src={project.embedUrl}
                          title={`${project.title} embedded demo`}
                          className="w-full h-full border-0"
                          allowFullScreen
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="relative w-full aspect-[16/10] bg-white overflow-hidden">
                        <img
                          src={project.image}
                          alt={`${project.title} interface preview`}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                          loading="eager"
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-black/[0.02] border border-black/[0.06] flex items-center justify-center">
                    <span className="text-xs font-mono font-semibold text-secondary/50 tracking-widest uppercase">
                      System Architecture Preview
                    </span>
                  </div>
                )}
              </div>

            </div>
          </div>
        </section>

        {/* ========================================================
            THE PROBLEM STATEMENT (When Available)
           ======================================================== */}
        {project.caseStudy.problem && (
          <section aria-label="The Problem" className="mb-14 sm:mb-20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-mono font-bold tracking-[0.25em] text-secondary/80 uppercase">
                THE PROBLEM
              </h2>
            </div>
            <div className="bg-white/80 backdrop-blur-md border border-black/[0.08] rounded-[2rem] p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
              <p className="text-base sm:text-lg text-primary font-medium leading-relaxed">
                {project.caseStudy.problem}
              </p>
            </div>
          </section>
        )}

        {/* ========================================================
            PROJECT GOALS (When Available)
           ======================================================== */}
        {project.caseStudy.goals && project.caseStudy.goals.length > 0 && (
          <section aria-labelledby="goals-heading" className="mb-14 sm:mb-20">
            <div className="flex items-center justify-between mb-6">
              <h2 id="goals-heading" className="text-xs font-mono font-bold tracking-[0.25em] text-secondary/80 uppercase">
                PROJECT GOALS
              </h2>
              <span className="text-[11px] font-mono text-secondary/50">
                Strategic Targets
              </span>
            </div>

            <div className="bg-white/80 backdrop-blur-md border border-black/[0.08] rounded-[2rem] p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.caseStudy.goals.map((goal, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-black/[0.02] border border-black/[0.04]">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                      <Target size={12} strokeWidth={2.5} />
                    </span>
                    <p className="text-xs sm:text-sm text-secondary/90 leading-relaxed font-medium">
                      {goal}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ========================================================
            CORE FEATURES / CORE EXPERIENCE
           ======================================================== */}
        {project.caseStudy.coreFeatures && project.caseStudy.coreFeatures.length > 0 && (
          <section aria-labelledby="features-heading" className="mb-14 sm:mb-20">
            <div className="flex items-center justify-between mb-6">
              <h2 id="features-heading" className="text-xs font-mono font-bold tracking-[0.25em] text-secondary/80 uppercase">
                CORE FEATURES & EXPERIENCE
              </h2>
              <span className="text-[11px] font-mono text-secondary/50">
                Key Modules
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {project.caseStudy.coreFeatures.map((feature, fIdx) => (
                <div
                  key={fIdx}
                  className="bg-white/80 backdrop-blur-md border border-black/[0.08] rounded-[1.5rem] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.02)] flex flex-col justify-between"
                >
                  <div>
                    <div className="w-2 h-2 rounded-full bg-primary/70 mb-3"></div>
                    <h3 className="text-sm sm:text-base font-semibold text-primary mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-secondary/85 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ========================================================
            SECTION 02: KEY ENGINEERING CHALLENGES (2-Column Grid)
           ======================================================== */}
        <section aria-labelledby="challenges-heading" className="mb-14 sm:mb-20">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <h2 id="challenges-heading" className="text-xs font-mono font-bold tracking-[0.25em] text-secondary/80 uppercase">
              KEY ENGINEERING CHALLENGES & SOLUTIONS
            </h2>
            <span className="text-[11px] font-mono text-secondary/50">
              {project.caseStudy.challenges.length} Architectural Solutions
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {project.caseStudy.challenges.map((challenge, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-md border border-black/[0.08] hover:border-black/20 hover:shadow-[0_12px_40px_rgba(0,0,0,0.05)] hover:-translate-y-0.5 transition-all duration-300 rounded-[1.5rem] sm:rounded-[1.75rem] p-6 sm:p-7 flex flex-col justify-between group"
              >
                <div>
                  {/* Header: Sequential Index + Optional Category Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-8 h-8 rounded-full bg-black/[0.04] border border-black/[0.08] flex items-center justify-center text-xs font-mono font-bold text-primary group-hover:bg-[#141416] group-hover:text-white transition-colors">
                      0{idx + 1}
                    </span>
                    {challenge.tag && (
                      <span className="text-[10px] font-mono font-semibold tracking-wider uppercase text-secondary/70 bg-black/[0.03] border border-black/[0.06] px-2.5 py-0.5 rounded-full">
                        {challenge.tag}
                      </span>
                    )}
                  </div>

                  {/* Challenge Title */}
                  <h3 className="text-base sm:text-lg font-semibold text-primary tracking-tight mb-2">
                    {challenge.title}
                  </h3>

                  {/* Challenge Technical Explanation */}
                  <p className="text-sm sm:text-[15px] text-secondary/85 leading-relaxed font-normal">
                    {challenge.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================
            ARCHITECTURE & IMPLEMENTATION (When Available)
           ======================================================== */}
        {project.caseStudy.architecture && (
          <section aria-label="Architecture and Implementation" className="mb-14 sm:mb-20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-mono font-bold tracking-[0.25em] text-secondary/80 uppercase">
                ARCHITECTURE & IMPLEMENTATION
              </h2>
            </div>
            <div className="bg-white/80 backdrop-blur-md border border-black/[0.08] rounded-[2rem] p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
              <p className="text-base sm:text-lg text-primary font-medium leading-relaxed">
                {project.caseStudy.architecture}
              </p>
            </div>
          </section>
        )}

        {/* ========================================================
            SECTION 03: TECHNICAL STACK (Categorized Badge Groups)
           ======================================================== */}
        <section aria-labelledby="tech-stack-heading" className="mb-14 sm:mb-20">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <h2 id="tech-stack-heading" className="text-xs font-mono font-bold tracking-[0.25em] text-secondary/80 uppercase">
              TECHNICAL STACK
            </h2>
            <span className="text-[11px] font-mono text-secondary/50">
              Verified Production Tools
            </span>
          </div>

          <div className="bg-white/80 backdrop-blur-md border border-black/[0.08] rounded-[2rem] p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
            {project.caseStudy.categorizedTech && project.caseStudy.categorizedTech.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 divide-y md:divide-y-0 md:divide-x divide-black/[0.06]">
                {project.caseStudy.categorizedTech.map((group, gIdx) => (
                  <div key={gIdx} className={`${gIdx !== 0 ? 'pt-6 md:pt-0 md:pl-8' : ''} space-y-3`}>
                    <p className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-secondary/60">
                      {group.category}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-3.5 py-1.5 rounded-full bg-white border border-black/[0.09] text-xs font-mono font-semibold text-primary shadow-[0_1px_3px_rgba(0,0,0,0.02)] hover:border-black/25 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2.5">
                {project.caseStudy.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-full bg-white border border-black/[0.09] text-xs sm:text-sm font-mono font-semibold text-primary shadow-[0_1px_3px_rgba(0,0,0,0.02)] hover:border-black/25 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ========================================================
            OUTCOME & LEARNINGS (When Available)
           ======================================================== */}
        {project.caseStudy.outcomeAndLearnings && (
          <section aria-label="Outcome and Learnings" className="mb-14 sm:mb-20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-mono font-bold tracking-[0.25em] text-secondary/80 uppercase">
                OUTCOME & LEARNINGS
              </h2>
            </div>
            <div className="bg-white/80 backdrop-blur-md border border-black/[0.08] rounded-[2rem] p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
              <p className="text-base sm:text-lg text-primary font-medium leading-relaxed">
                {project.caseStudy.outcomeAndLearnings}
              </p>
            </div>
          </section>
        )}

        {/* ========================================================
            FUTURE IMPROVEMENTS (When Available)
           ======================================================== */}
        {project.caseStudy.futureImprovements && project.caseStudy.futureImprovements.length > 0 && (
          <section aria-labelledby="future-heading" className="mb-14 sm:mb-20">
            <div className="flex items-center justify-between mb-6">
              <h2 id="future-heading" className="text-xs font-mono font-bold tracking-[0.25em] text-secondary/80 uppercase">
                FUTURE IMPROVEMENTS
              </h2>
              <span className="text-[11px] font-mono text-secondary/50">
                Technical Roadmap
              </span>
            </div>

            <div className="bg-white/80 backdrop-blur-md border border-black/[0.08] rounded-[2rem] p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.caseStudy.futureImprovements.map((imp, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-black/[0.02] border border-black/[0.04] flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-500/10 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Compass size={12} strokeWidth={2.5} />
                    </span>
                    <p className="text-xs sm:text-sm text-secondary/90 leading-relaxed font-normal">
                      {imp}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ========================================================
            SEQUENTIAL PROJECT NAVIGATION
           ======================================================== */}
        <aside aria-label="Next Project" className="mt-4">
          <div className="bg-white/80 backdrop-blur-md border border-black/[0.08] rounded-[2rem] p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.03)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:border-black/15 transition-all">
            <div>
              <p className="text-[10px] font-mono font-bold tracking-[0.25em] text-secondary/60 uppercase mb-2">
                NEXT CASE STUDY
              </p>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-primary">
                {nextProject.title}
              </h3>
              <p className="text-xs font-mono text-secondary/80 mt-1">
                {nextProject.subtitle}
              </p>
            </div>
            <Link
              href={`/case-study/${nextProject.slug}`}
              className="bg-[#141416] text-white px-7 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-black hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-[0_4px_16px_rgba(0,0,0,0.1)] inline-flex items-center gap-2 group shrink-0 cursor-pointer"
            >
              <span>Read Case Study</span>
              <ArrowUpRight size={14} strokeWidth={2.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </aside>

      </article>

      <Footer />
    </main>
  );
}
