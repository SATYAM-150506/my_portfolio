import Header from '@/components/sections/header';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Projects from '@/components/sections/projects';
import Certifications from '@/components/sections/certifications';
import Contact from '@/components/sections/contact';
import Footer from '@/components/sections/footer';
import StarrySky from '@/components/ui/starry-sky';
import { FloatingAIAssistant } from '@/components/ui/floating-ai-assistant';
import BlogSection from '@/components/sections/blog';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background relative overflow-x-hidden">
      <StarrySky />
      <Header />
      <main className="flex-1 z-10">
        <Hero />
        <About />
        <Projects />
        <Certifications />
        <BlogSection />
        <Contact />
      </main>
      <Footer />
      <FloatingAIAssistant />
    </div>
  );
}
