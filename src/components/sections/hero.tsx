"use client";

import { Button } from "@/components/ui/button";
import AIGreeting from "@/components/ui/ai-greeting";
import Link from "next/link";
import { ArrowDown, Loader2 } from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";
import Robot from "@/components/ui/robot";
import { Suspense } from "react";

const Hero = () => {
  const [ref, isVisible] = useFadeIn();

  return (
    <section id="home" className="container min-h-screen flex items-center justify-center pt-24 sm:pt-16">
      <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center w-full max-w-6xl">
        <div className={`text-center lg:text-left ${isVisible ? 'fade-in-left is-visible' : 'fade-in-left'}`}>
            <Suspense fallback={<div className="flex items-center gap-2 text-sm text-accent font-mono mb-4"><Loader2 className="h-4 w-4 animate-spin" /> <p>Waking up AI...</p></div>}>
              <AIGreeting />
            </Suspense>
            <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter">
              Satyam
            </h1>
            <h2 className="text-2xl md:text-3xl font-medium text-primary mt-2">
              Computer Science & Engineering Student
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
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
        <div className="hidden lg:flex justify-center items-center h-[500px]">
           <div className={`w-full h-full ${isVisible ? 'fade-in-right is-visible' : 'fade-in-right'}`}>
              <Robot />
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
