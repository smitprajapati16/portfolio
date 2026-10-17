import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main suppressHydrationWarning className="min-h-screen relative selection:bg-black/10 selection:text-primary">
      {/* Background Effect Container */}
      <div className="bg-glow-container">
        <div className="glow-green"></div>
        <div className="glow-blue"></div>
        <div className="glow-orange"></div>
      </div>
      
      <Navbar />
      
      <Hero />
      <Projects />
      
      {/* SPA Sections: About me, Skills, Experience placed consecutively after Selected Work */}
      <About />
      <Skills />
      <Experience />
      
      <Cta />
      
      <Footer />
    </main>
  );
}
