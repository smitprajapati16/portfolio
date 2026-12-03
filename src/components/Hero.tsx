import { Marquee } from './Marquee';

export function Hero() {
  return (
    <section className="relative pt-40 pb-20 lg:pt-28 lg:pb-16 min-h-[100svh] flex flex-col justify-center items-center text-center px-4 overflow-x-clip">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 border border-black/10 bg-white/40 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-mono tracking-widest text-secondary mb-12 lg:mb-[min(3rem,4vh)] shadow-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
        ACCEPTING NEW CLIENT PROJECTS
      </div>
      
      {/* Main Heading */}
      <h1 className="text-[clamp(3.75rem,15vw,4.5rem)] md:text-[clamp(5rem,12vw,8rem)] lg:text-[clamp(4.75rem,min(15.5vh,12vw),11rem)] font-bold tracking-tighter max-w-6xl leading-[0.85] mb-8 lg:mb-[min(2rem,3vh)] text-primary">
        I BUILD <br /> FOR THE <span className="font-serif italic font-medium text-primary">web.</span>
      </h1>
      
      {/* Subtitle */}
      <p className="text-secondary max-w-2xl text-base md:text-lg mb-12 lg:mb-[min(3rem,4vh)] leading-relaxed font-medium">
        I am <strong className="text-primary font-bold">Smit</strong>, a Full Stack Developer building fast websites, production-grade software, and responsive digital products.
      </p>
      
      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-24 lg:mb-[min(6rem,8vh)] z-10 w-full sm:w-auto px-6">
        <a href="#contact" className="relative inline-flex w-full sm:w-auto h-[52px] rounded-full bg-primary p-[4px] hover:-translate-y-1 transition-transform shadow-xl group cursor-pointer">
          <span className="relative flex h-full w-full overflow-hidden rounded-full p-[1.5px]">
            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(255,255,255,0)_0%,#ffffff_50%,rgba(255,255,255,0)_100%)]" />
            <span className="relative flex h-full w-full items-center justify-center rounded-full bg-primary px-6 text-xs font-bold tracking-widest text-white transition-all group-hover:bg-primary/90">
              Start a project &rarr;
            </span>
          </span>
        </a>
        <a href="#work" className="w-full sm:w-auto flex items-center justify-center px-8 py-4 bg-white text-primary border border-black/10 rounded-full text-xs font-bold tracking-widest hover:bg-gray-50 transition-all shadow-sm hover:-translate-y-1 cursor-pointer">
          VIEW MY WORK
        </a>
      </div>
      
      {/* Bottom Marquee */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden border-y border-black/5 py-5 bg-white/10 backdrop-blur-[2px]">
        <Marquee />
      </div>
    </section>
  );
}
