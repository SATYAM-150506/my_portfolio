"use client";

import { Button } from "@/components/ui/button";
import AIGreeting from "@/components/ui/ai-greeting";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { useFadeIn } from "@/hooks/use-fade-in";

const Hero = () => {
  const [ref, isVisible] = useFadeIn();

  return (
    <section id="home" className="container min-h-screen flex flex-col justify-center pt-16 sm:pt-0">
      <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-center">
        <div className={`order-2 lg:order-1 ${isVisible ? 'fade-in-left is-visible' : 'fade-in-left'}`}>
          <AIGreeting />
          <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter">
            Satyam
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-primary mt-2">
            Computer Science & Engineering Student
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            A passionate developer building immersive and user-centric web experiences. Currently exploring the universe of full-stack development and cloud technologies.
          </p>
          <div className="mt-8 flex gap-4">
            <Button asChild size="lg">
              <Link href="#projects">View My Work</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
        <div className={`order-1 lg:order-2 relative w-full h-full flex items-center justify-center ${isVisible ? 'fade-in-right is-visible' : 'fade-in-right'}`}>
           <Image 
            src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-demos.appspot.com/o/projects%2FPj3G1s2P1sZ4d3Y5E6r7%2F2f63e6398f6d5f7f2d22f741639c099c150b4f8e.png?alt=media&token=8d89352c-4e6c-48b8-9de1-2c9744158957"
            alt="Satyam's Avatar"
            width={400} 
            height={400} 
            className="rounded-full shadow-2xl"
            data-ai-hint="professional developer avatar"
            />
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
