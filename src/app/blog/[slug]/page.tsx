import { posts } from "@/lib/blog-data";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import Image from "next/image";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
    const post = posts.find((p) => p.slug === params.slug);

    if (!post) {
        return notFound();
    }

    return (
        <article className="container max-w-4xl py-24 sm:py-32">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline">
                    {post.title}
                </h1>
                <p className="text-muted-foreground mt-4">{post.date}</p>
            </div>
            
            <Image
                src={post.image}
                alt={post.title}
                width={1200}
                height={600}
                className="rounded-lg object-cover mb-12"
                data-ai-hint={post['data-ai-hint']}
            />

            <div className="prose prose-lg dark:prose-invert max-w-none mx-auto">
                <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>
        </article>
    );
}

// Generate static paths for all blog posts
export async function generateStaticParams() {
    return posts.map((post) => ({
      slug: post.slug,
    }));
}
