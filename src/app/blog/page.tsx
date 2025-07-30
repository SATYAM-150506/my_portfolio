import { posts } from "@/lib/blog-data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function BlogPage() {
    return (
        <div className="container py-24 sm:py-32">
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-center mb-16">
                My Blog
            </h1>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                    <div key={post.slug} className="p-px rounded-lg hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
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
        </div>
    );
}
