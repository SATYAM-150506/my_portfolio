"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Skills from "./skills";
import { useFadeIn } from "@/hooks/use-fade-in";

const About = () => {
  const [ref, isVisible] = useFadeIn();

  return (
    <section id="about" className="container py-24 sm:py-32">
      <div ref={ref} className={`space-y-8 ${isVisible ? 'fade-in-scroll is-visible' : 'fade-in-scroll'}`}>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-center">
            About Me
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-3xl mx-auto text-center">
            Enthusiastic and self-motivated Student with a strong grasp of programming fundamentals and hands-on experience in developing web applications. Passionate about learning new technologies, writing clean and efficient code, and contributing to real-world software projects.
          </p>
          <p className="mt-4 text-muted-foreground text-lg max-w-3xl mx-auto text-center">
            Proficient in object-oriented programming with C, C++, and Java, and knowledgeable in working with databases such as MySQL and MongoDB. Strong problem-solving abilities and a team-oriented mindset with a keen interest in full-stack development.
          </p>
        </div>
        
        <Card className="bg-card/50 backdrop-blur-sm max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle>Education</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">Bachelor of Engineering (Computer Science)</h3>
                <p className="text-muted-foreground">Chitkara University</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">2023-2027</p>
                <Badge variant="secondary">CGPA: 9.28</Badge>
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">Higher Secondary Education</h3>
                <p className="text-muted-foreground">Sanskar Valley Public School (Rohtak)</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">2023</p>
                <Badge variant="secondary">Score: 86.8%</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Skills />

      </div>
    </section>
  );
};

export default About;
