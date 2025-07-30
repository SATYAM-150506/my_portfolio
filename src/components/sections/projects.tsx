"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useFadeIn } from "@/hooks/use-fade-in";

const projects = [
  {
    title: "AidWings - Animal Adoption & Rescue",
    description: "A full-stack platform enabling users to adopt, donate, or rescue animals. Features include animal listing, filtering, search, and vaccination reminders.",
    tags: ["HTML", "CSS", "JavaScript", "MongoDB"],
    link: "https://github.com/SATYAM-150506/LemonJeera_Coders",
  },
  {
    title: "Shoe Plaza – E-commerce Website",
    description: "A responsive footwear e-commerce site with an interactive UI, product listings, cart functionality, and smooth navigation for a user-friendly experience.",
    tags: ["React", "CSS"],
    link: "https://github.com/SATYAM-150506/reactproject",
  },
  {
    title: "Expense Tracker",
    description: "A full-stack expense tracking app with CRUD functionality. Built with Express.js and MongoDB for scalable data management and persistent budget tracking.",
    tags: ["HTML", "CSS", "JavaScript", "Express.js", "MongoDB"],
    link: "https://github.com/SATYAM-150506/Expense_Tracker",
  },
  {
    title: "Taskify – To-Do List Web App",
    description: "A lightweight, responsive To-Do List application for managing daily tasks. Uses local storage for offline persistence and features task filtering.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/SATYAM-150506/Taskify",
  },
];

const Projects = () => {
  const [ref, isVisible] = useFadeIn();

  return (
    <section id="projects" className="bg-muted/30 py-24 sm:py-32">
      <div ref={ref} className={`container ${isVisible ? 'fade-in-scroll is-visible' : 'fade-in-scroll'}`}>
        <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-16">
          My Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
             <div key={project.title} className={`p-px rounded-lg hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 ${index % 2 === 0 ? (isVisible ? 'fade-in-left is-visible' : 'fade-in-left') : (isVisible ? 'fade-in-right is-visible' : 'fade-in-right')}`}>
              <Card className="h-full flex flex-col bg-card/50 backdrop-blur-sm border-transparent hover:border-primary/30 transition-all duration-300">
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href={project.link} target="_blank">View Project</Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
