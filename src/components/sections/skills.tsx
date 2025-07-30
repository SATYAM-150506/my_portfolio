"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

const skillsData = [
  { skill: "C++", proficiency: 90, fill: "hsl(var(--primary))" },
  { skill: "Java", proficiency: 85, fill: "hsl(var(--primary))" },
  { skill: "JavaScript", proficiency: 95, fill: "hsl(var(--primary))" },
  { skill: "React", proficiency: 90, fill: "hsl(var(--accent))" },
  { skill: "Tailwind CSS", proficiency: 80, fill: "hsl(var(--accent))" },
  { skill: "MySQL", proficiency: 75, fill: "hsl(var(--secondary))" },
  { skill: "MongoDB", proficiency: 80, fill: "hsl(var(--secondary))" },
  { skill: "Git", proficiency: 85, fill: "hsl(var(--muted-foreground))" },
];

const tools = ["Visual Studio Code", "Git", "IntelliJ", "Visual Studio"];

const Skills = () => {
  const chartConfig = {
    proficiency: {
      label: "Proficiency",
    },
  };

  return (
    <section id="skills" className="container py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-16">
        Technical Skills & Tools
      </h2>
      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Programming Languages & Frameworks</CardTitle>
            <CardDescription>My proficiency in key technologies.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="w-full h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={skillsData} layout="vertical" margin={{ left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis
                    dataKey="skill"
                    type="category"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "hsl(var(--foreground))", fontSize: 14 }}
                    width={100}
                  />
                  <Tooltip
                    cursor={{ fill: "hsl(var(--muted))" }}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Bar dataKey="proficiency" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Tools & Platforms</CardTitle>
            <CardDescription>The tools I use to bring ideas to life.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {tools.map((tool) => (
              <div key={tool} className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle-2 h-5 w-5 text-accent"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
                <span className="font-medium">{tool}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Skills;
