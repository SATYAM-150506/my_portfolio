"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";
import { AIAssistantChat } from "./ai-assistant-chat";

export const FloatingAIAssistant = () => {
  const [isChatOpen, setChatOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-8 right-8 z-50">
        <Button
          size="icon"
          className="rounded-full w-14 h-14 shadow-lg"
          onClick={() => setChatOpen(true)}
        >
          <Bot className="h-7 w-7" />
          <span className="sr-only">Open AI Assistant</span>
        </Button>
      </div>
      <AIAssistantChat isOpen={isChatOpen} onOpenChange={setChatOpen} />
    </>
  );
};
