import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Skills from "./skills";

const About = () => {
  return (
    <section id="about" className="container py-24 sm:py-32">
      <div className="grid lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-1">
          <div className="sticky top-28">
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <Image
                  src="https://placehold.co/400x400.png"
                  alt="Avatar of Satyam"
                  width={400}
                  height={400}
                  className="rounded-lg w-full"
                  data-ai-hint="male portrait"
                />
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="lg:col-span-2 space-y-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline">
              About Me
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Enthusiastic and self-motivated Student with a strong grasp of programming fundamentals and hands-on experience in developing web applications. Passionate about learning new technologies, writing clean and efficient code, and contributing to real-world software projects.
            </p>
            <p className="mt-4 text-muted-foreground text-lg">
              Proficient in object-oriented programming with C, C++, and Java, and knowledgeable in working with databases such as MySQL and MongoDB. Strong problem-solving abilities and a team-oriented mindset with a keen interest in full-stack development.
            </p>
          </div>
          
          <Card className="bg-card/50 backdrop-blur-sm">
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
      </div>
    </section>
  );
};

export default About;
