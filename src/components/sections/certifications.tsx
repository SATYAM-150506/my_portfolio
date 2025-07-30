"use client";

import { useFadeIn } from "@/hooks/use-fade-in";

const certifications = [
  {
    title: "AI/ML for Geodata Analysis",
    issuer: "IIRS, Dehradun",
    description: "Completed an intensive course on applying AI and Machine Learning techniques to geospatial data analysis."
  },
  {
    title: "Deloitte Technology Job Simulation",
    issuer: "Forage (Verification Code: ynaCubm345rpAxSS7)",
    description: "Participated in a job simulation focusing on real-world technology challenges faced at Deloitte."
  },
  {
    title: "Introduction to Cloud Computing",
    issuer: "Coursera",
    description: "Gained foundational knowledge of cloud computing concepts, services, and deployment models."
  },
];

const Certifications = () => {
  const [ref, isVisible] = useFadeIn();

  return (
    <section id="certifications" className="container py-24 sm:py-32">
       <div ref={ref} className={`${isVisible ? 'fade-in-scroll is-visible' : 'fade-in-scroll'}`}>
        <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-16">
          Certifications & Achievements
        </h2>
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-border rounded-full" aria-hidden="true"></div>
          <div className="relative flex flex-col gap-12">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center w-full">
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right fade-in-left' : 'pl-8 text-left fade-in-right'} ${isVisible ? 'is-visible' : ''}`}>
                    <div className="bg-card p-6 rounded-lg shadow-lg border border-border/50">
                      <h3 className="text-xl font-bold text-primary">{cert.title}</h3>
                      <p className="text-muted-foreground font-semibold mt-1">{cert.issuer}</p>
                      <p className="text-sm text-muted-foreground mt-2">{cert.description}</p>
                    </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center absolute left-1/2 -translate-x-1/2 z-10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award text-primary-foreground"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                </div>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pl-8 text-left' : 'pr-8 text-right'}`}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
