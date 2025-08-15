"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Github, Linkedin, Mail, MapPin, Phone, Loader2 } from "lucide-react";
import { LeetCodeIcon } from "@/components/icons/leetcode-icon";
import Link from "next/link";
import { useFadeIn } from "@/hooks/use-fade-in";
import { useState } from "react";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

const Contact = () => {
  const { toast } = useToast();
  const [ref, isVisible] = useFadeIn();
  const [isSubmitting, setIsSubmitting] = useState(false);


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('Something went wrong');
      }
      
      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      form.reset();
    } catch (error) {
       toast({
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="container py-24 sm:py-32">
      <div ref={ref} className="grid md:grid-cols-2 gap-16">
        <div className={isVisible ? 'fade-in-left is-visible' : 'fade-in-left'}>
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Get In Touch
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Have a question, a project idea, or just want to connect? Drop me a message! I'm always open to discussing new opportunities and collaborations. You can also find me on these platforms, or ask my AI assistant.
          </p>
          <div className="mt-8 space-y-4 text-muted-foreground">
            <div className="flex items-center gap-4">
              <Mail className="h-5 w-5 text-primary" />
              <a href="mailto:satyampruthi2006@gmail.com" className="hover:text-primary">
                satyampruthi2006@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-5 w-5 text-primary" />
              <a href="tel:+919034421050" className="hover:text-primary">
                +91 9034421050
              </a>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="h-5 w-5 text-primary" />
              <span>985-C/32 Shivaji Colony, Rohtak (Haryana), India</span>
            </div>
          </div>
          <div className="mt-8 flex gap-4">
            <Button asChild variant="outline" size="icon">
              <Link href="https://github.com/SATYAM-150506" target="_blank" aria-label="GitHub">
                <Github />
              </Link>
            </Button>
            <Button asChild variant="outline" size="icon">
              <Link href="https://www.linkedin.com/in/satyam-pruthi-ba683930a/" target="_blank" aria-label="LinkedIn">
                <Linkedin />
              </Link>
            </Button>
            <Button asChild variant="outline" size="icon">
              <Link href="https://leetcode.com/u/SATYAM150506/" target="_blank" aria-label="LeetCode">
                <LeetCodeIcon className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
        <div className={isVisible ? 'fade-in-right is-visible' : 'fade-in-right'}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your Name" {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="your.email@example.com" {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Tell me about your idea..." {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Send Message"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
