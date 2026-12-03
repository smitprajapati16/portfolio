"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, Home, Briefcase, User } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(window.location.hash);
    };
    handleHashChange(); // Check on mount
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [pathname]); // Re-run when pathname changes to catch cross-page hash navigation

  const getLinkClass = (path: string, hash: string = "") => {
    // If we're checking a separate page route (like /about)
    if (path !== "/") {
      if (pathname === path) {
        return "text-indigo-950 transition-colors py-2 px-5 rounded-full bg-[#edeaff] cursor-pointer";
      }
      return "hover:text-primary text-secondary transition-colors py-2 px-5 cursor-pointer";
    }

    // If we are checking Home page links
    if (pathname === "/") {
      if (hash) {
        // It's a specific section like #work
        if (activeHash === hash) {
          return "text-indigo-950 transition-colors py-2 px-5 rounded-full bg-[#edeaff] cursor-pointer";
        }
      } else {
        // It's the root Home link (no hash)
        if (!activeHash || activeHash === "") {
          return "text-indigo-950 transition-colors py-2 px-5 rounded-full bg-[#edeaff] cursor-pointer";
        }
      }
    }
    
    return "hover:text-primary text-secondary transition-colors py-2 px-5 cursor-pointer";
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 py-5 bg-[#fdfdfd]/90 backdrop-blur-md border-b border-black/5">
      <div className="max-w-[90rem] mx-auto px-6 md:px-12 w-full flex items-center justify-between">
        <Link href="/" onClick={() => setActiveHash("")} className="text-xl tracking-tight text-primary flex items-baseline cursor-pointer">
        <span className="font-bold">smit</span>
        <span className="text-secondary font-semibold">.dev</span>
      </Link>
      
      <nav className="hidden md:flex items-center gap-2 text-[13px] font-medium">
        <Link href="/" onClick={() => setActiveHash("")} className={`${getLinkClass("/", "")} flex items-center gap-1.5`}><Home size={16} /> Home</Link>
        <Link href="/#work" onClick={() => setActiveHash("#work")} className={`${getLinkClass("/", "#work")} flex items-center gap-1.5`}><Briefcase size={16} /> Work</Link>
        <Link href="/#about" onClick={() => setActiveHash("#about")} className={`${getLinkClass("/", "#about")} flex items-center gap-1.5`}><User size={16} /> About me</Link>
      </nav>
      
      <div className="flex items-center gap-4">
        <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-[#111111] text-white text-[10px] sm:text-xs font-bold tracking-[0.2em] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full hover:bg-black transition-transform hover:scale-105 active:scale-95 shadow-md cursor-pointer">
          LET'S TALK
        </Link>
        
        <button 
          className="md:hidden text-primary p-2 -mr-2 cursor-pointer relative z-[60]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X size={28} className="pointer-events-none" /> : <Menu size={28} className="pointer-events-none" />}
        </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-black/5 shadow-2xl flex flex-col p-6 gap-4 md:hidden z-[100]">
          <Link href="/" onClick={() => { setActiveHash(""); setIsMobileMenuOpen(false); }} className={`flex items-center gap-3 text-lg font-medium p-3 rounded-xl ${pathname === "/" && activeHash === "" ? "bg-[#edeaff] text-indigo-950" : "text-secondary"}`}>
            <Home size={20} /> Home
          </Link>
          <Link href="/#work" onClick={() => { setActiveHash("#work"); setIsMobileMenuOpen(false); }} className={`flex items-center gap-3 text-lg font-medium p-3 rounded-xl ${pathname === "/" && activeHash === "#work" ? "bg-[#edeaff] text-indigo-950" : "text-secondary"}`}>
            <Briefcase size={20} /> Work
          </Link>
          <Link href="/#about" onClick={() => { setActiveHash("#about"); setIsMobileMenuOpen(false); }} className={`flex items-center gap-3 text-lg font-medium p-3 rounded-xl ${pathname === "/" && activeHash === "#about" ? "bg-[#edeaff] text-indigo-950" : "text-secondary"}`}>
            <User size={20} /> About me
          </Link>
          
          <div className="h-[1px] w-full bg-black/5 my-2"></div>
        </div>
      )}
    </header>
  );
}
