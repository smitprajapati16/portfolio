import { Navbar } from "@/components/Navbar";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";

export default function AboutPage() {
  return (
    <main suppressHydrationWarning className="min-h-screen flex flex-col relative selection:bg-black/10 selection:text-primary">
      {/* Background Effect Container */}
      <div className="bg-glow-container fixed top-0 left-0 w-full h-full -z-10">
        <div className="glow-green"></div>
        <div className="glow-blue"></div>
        <div className="glow-orange"></div>
      </div>
      
      <Navbar />
      
      <div className="flex flex-col justify-center pt-24 w-full">
        <About />
        <Skills />
        <Experience />
      </div>
      
      <Footer />
    </main>
  );
}
