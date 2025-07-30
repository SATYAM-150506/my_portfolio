"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { posts } from "@/lib/blog-data";
import { useFadeIn } from "@/hooks/use-fade-in";
import Image from "next/image";

const BlogSection = () => {
    const [ref, isVisible] = useFadeIn({ threshold: 0.1, triggerOnce: false });
    const latestPosts = posts.slice(0, 2);

    return (
        <section id="blog" className="py-24 sm:py-32">
            <div ref={ref} className={`container ${isVisible ? 'fade-in-scroll is-visible' : 'fade-in-scroll'}`}>
                <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-16">
                    From My Blog
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {latestPosts.map((post) => (
                         <div key={post.slug} className={`p-px rounded-lg hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 ${isVisible ? 'fade-in-scroll is-visible' : 'fade-in-scroll'}`}>
                            <Card className="h-full flex flex-col bg-card/50 backdrop-blur-sm border-transparent hover:border-primary/30 transition-all duration-300">
                                <CardHeader>
                                    <Link href={`/blog/${post.slug}`}>
                                        <Image
                                            src={post.image}
                                            alt={post.title}
                                            width={600}
                                            height={400}
                                            className="rounded-t-lg object-cover"
                                            data-ai-hint={post['data-ai-hint']}
                                        />
                                    </Link>
                                    <CardTitle className="pt-4">{post.title}</CardTitle>
                                    <CardDescription>{post.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <p className="text-sm text-muted-foreground">{post.date}</p>
                                </CardContent>
                                <CardFooter>
                                    <Button asChild className="w-full">
                                        <Link href={`/blog/${post.slug}`}>Read More</Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        </div>
                    ))}
                </div>
                 <div className="text-center mt-16">
                    <Button asChild variant="outline">
                        <Link href="/blog">View All Posts</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
