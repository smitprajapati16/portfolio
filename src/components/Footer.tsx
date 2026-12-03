import { GithubIcon, LinkedinIcon } from './icons';

export function Footer() {
  return (
    <footer className="py-12 border-t border-black/10 relative z-10 bg-white/30 backdrop-blur-lg">
      <div className="max-w-[90rem] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold tracking-tight text-primary mb-2">
            smit<span className="text-secondary font-medium">.dev</span>
          </h2>
          <p className="text-sm text-secondary font-medium">
            Building fast websites and production-grade software.
          </p>
        </div>
        
        <div className="flex items-center gap-6 text-sm font-semibold">
          <a href="https://www.linkedin.com/in/smitprajapati1607/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-[#0a66c2] transition-colors flex items-center gap-2">
            <LinkedinIcon size={20} />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
          <a href="https://github.com/smitprajapati16" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-black transition-colors flex items-center gap-2">
            <GithubIcon size={20} />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
      
      <div className="max-w-[90rem] mx-auto px-6 md:px-12 mt-12">
        <div className="pt-6 border-t border-black/5 flex flex-col md:flex-row justify-between items-center text-xs text-secondary font-medium">
          <p>&copy; {new Date().getFullYear()} Smit Prajapati. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
