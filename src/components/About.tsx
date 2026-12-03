import Link from 'next/link';

export function About() {
  return (
    <section id="about" className="py-12 md:py-24 lg:py-12 lg:min-h-screen lg:flex lg:items-center px-6 md:px-12 max-w-[90rem] mx-auto relative z-10 w-full overflow-x-clip">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8 w-full">
        
        {/* Left Column - Editorial Typography */}
        <div className="flex flex-col items-start lg:w-[45%] shrink-0 max-w-full">
          <p className="text-xs md:text-sm font-mono font-bold tracking-[0.25em] text-secondary/70 uppercase mb-8 lg:mb-[min(2rem,3vh)]">
            ABOUT ME
          </p>
          
          <h2 className="text-[12vw] sm:text-7xl md:text-[min(6.5rem,8.5vw)] lg:text-[clamp(2.75rem,min(8.5vh,5.4vw),6.5rem)] whitespace-nowrap font-medium leading-[1.05] tracking-tight text-primary mb-2">
            Hi, I'm Smit.
          </h2>
          <h2 className="text-[10vw] sm:text-7xl md:text-[min(6.5rem,8.2vw)] lg:text-[clamp(2.5rem,min(8.5vh,5.1vw),6.5rem)] whitespace-nowrap font-serif italic leading-[1.05] text-primary mb-10 lg:mb-[min(2.5rem,3.5vh)]">
            Software Engineer.
          </h2>
          
          <p className="text-secondary/80 text-lg md:text-xl max-w-xl leading-relaxed font-medium mb-12 lg:mb-[min(3rem,4vh)]">
            I build fast, reliable, production-grade software ranging from dynamic applications to robust AI-powered platforms. I am a Full Stack Developer deeply passionate about solving complex engineering problems, and I am currently available for freelance projects and full-time roles.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <a 
              href="https://mail.google.com/mail/?view=cm&fs=1&to=smitprajapati1607@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#111111] text-white px-8 py-4 rounded-full text-xs font-bold tracking-widest hover:bg-black hover:-translate-y-1 active:translate-y-0 transition-transform shadow-[0_8px_30px_rgba(0,0,0,0.12)] cursor-pointer"
            >
              Start a project &rarr;
            </a>
            <a 
              href="/Smit_SWE.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border border-black/15 text-primary px-8 py-4 rounded-full text-xs font-bold tracking-widest hover:bg-black/[0.03] hover:-translate-y-1 active:translate-y-0 transition-transform shadow-sm cursor-pointer"
            >
              View Resume
            </a>
          </div>
        </div>

        {/* Right Column - Massive Editorial Image */}
        <div className="lg:w-[50%] w-full flex justify-center lg:justify-end mt-12 lg:mt-0">
          <div className="relative w-full max-w-[550px] lg:max-w-[min(550px,56vh)] aspect-[4/5] rounded-[3rem] p-4 bg-white/40 backdrop-blur-md border border-black/5 shadow-[0_20px_80px_rgba(0,0,0,0.08)] group">
            
            {/* The Image Container */}
            <div className="w-full h-full relative rounded-[2.5rem] overflow-hidden bg-[#f0f0f0]">
              {/* Using standard img tag to bypass Next.js image caching as requested */}
              <img 
                src="/about-image.png" 
                alt="Smit Prajapati" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 border border-black/10 rounded-[2.5rem] pointer-events-none z-10"></div>
            </div>

            {/* Floating Glass Badges */}
            <div className="absolute top-12 -left-4 md:-left-12 px-3 md:px-6 py-2 md:py-4 rounded-xl md:rounded-2xl bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] flex items-center gap-2 md:gap-3 z-20 hover:-translate-y-1 transition-transform cursor-default scale-90 md:scale-100 origin-top-left">
              <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[8px] md:text-xs font-bold text-primary tracking-wide">Available for projects</span>
            </div>

            <div className="absolute bottom-32 -left-2 md:-left-8 px-3 md:px-6 py-2 md:py-4 rounded-xl md:rounded-2xl bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] flex items-center gap-2 md:gap-3 z-20 hover:-translate-y-1 transition-transform cursor-default scale-90 md:scale-100 origin-bottom-left">
              <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-blue-500"></span>
              <span className="text-[8px] md:text-xs font-bold text-primary tracking-wide">1+ yr production experience</span>
            </div>

            <div className="absolute bottom-10 -right-4 md:-right-8 px-3 md:px-6 py-2 md:py-4 rounded-xl md:rounded-2xl bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] flex items-center gap-2 md:gap-3 z-20 hover:-translate-y-1 transition-transform cursor-default scale-90 md:scale-100 origin-bottom-right">
              <span className="text-[8px] md:text-xs font-bold text-primary tracking-wide">Frontend • Backend • AI</span>
              <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-orange-500"></span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
