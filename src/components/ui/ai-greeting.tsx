"use client";

import { useState, useEffect } from "react";
import { personalizedGreeting } from "@/ai/flows/personalized-greeting";
import { Terminal } from "lucide-react";

const AIGreeting = () => {
  const [greeting, setGreeting] = useState("Analyzing your digital footprint...");

  useEffect(() => {
    const getGreeting = async () => {
      try {
        const result = await personalizedGreeting({
          location: "the web",
          browsingHistory: "portfolio visit",
        });
        setGreeting(result.greeting);
      } catch (error) {
        console.error("Failed to get personalized greeting:", error);
        setGreeting("Welcome, traveler of the digital cosmos!");
      }
    };

    getGreeting();
  }, []);

  return (
    <div className="flex items-center gap-2 text-sm text-accent font-mono mb-4">
      <Terminal className="h-4 w-4" />
      <p>{greeting}</p>
    </div>
  );
};

export default AIGreeting;
