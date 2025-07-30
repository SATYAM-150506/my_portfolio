"use client";

import { Button } from "@/components/ui/button";
import AIGreeting from "@/components/ui/ai-greeting";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";

const Hero = () => {
  const [ref, isVisible] = useFadeIn();

  return (
    <section id="home" className="container min-h-screen flex flex-col justify-center text-center lg:text-left pt-24 sm:pt-16">
      <div ref={ref} className="flex flex-col items-center">
        <div className={`${isVisible ? 'fade-in-scroll is-visible' : 'fade-in-scroll'}`}>
          <AIGreeting />
          <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter">
            Satyam
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-primary mt-2">
            Computer Science & Engineering Student
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
            A passionate developer building immersive and user-centric web experiences. Currently exploring the universe of full-stack development and cloud technologies.
          </p>
          <div className="mt-8 flex justify-center lg:justify-start gap-4">
            <Button asChild size="lg">
              <Link href="#projects">View My Work</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <Link href="#about" aria-label="Scroll to about section">
          <ArrowDown className="w-8 h-8 text-muted-foreground animate-bounce" />
        </Link>
      </div>
    </section>
  );
};

export default Hero;
