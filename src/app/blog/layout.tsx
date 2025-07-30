import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import StarrySky from "@/components/ui/starry-sky";
import { FloatingAIAssistant } from "@/components/ui/floating-ai-assistant";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-background relative overflow-x-hidden">
      <StarrySky />
      <Header />
      <main className="flex-1 z-10 pt-16">{children}</main>
      <Footer />
      <FloatingAIAssistant />
    </div>
  );
}
