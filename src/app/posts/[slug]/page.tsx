import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { PostNavigation } from "@/components/blog/PostNavigation";
import { getAllPosts, getPostBySlug, getPostPosition } from "@/services/postService";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.id }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.subtitle,
    openGraph: {
      title: post.title,
      description: post.subtitle,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const posts = getAllPosts();
  const index = getPostPosition(post.id);

  return (
    <>
      <ReadingProgress />
      <Container>
        <article className="py-10 sm:py-14">
          <header className="mb-8 max-w-3xl">
            <div className="mb-4 flex items-center gap-2">
              <Badge category={post.category} />
              <span className="font-mono text-xs text-slate-400">{post.orderLabel}</span>
            </div>
            <h1 className="mb-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">
              {post.title}
            </h1>
            <p className="text-lg leading-relaxed text-slate-600">{post.subtitle}</p>
            <div className="mt-4 flex gap-3 font-mono text-xs text-slate-500">
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </div>
          </header>

          <div className="grid gap-8 lg:grid-cols-[220px_minmax(0,720px)]">
            <TableOfContents content={post.content} />
            <div className="space-y-6">
              {post.content.map((block, blockIndex) => {
                if (block.type === "heading") {
                  return (
                    <h2
                      id={block.id}
                      key={`${block.id}-${blockIndex}`}
                      className="scroll-mt-24 pt-4 font-serif text-2xl font-bold"
                    >
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "code") {
                  return (
                    <CodeBlock
                      key={`code-${blockIndex}`}
                      code={block.code}
                      language={block.language}
                    />
                  );
                }
                if (block.type === "callout") {
                  return (
                    <aside
                      key={`callout-${blockIndex}`}
                      className="rounded-xl border border-emerald-200 bg-emerald-50 p-5"
                    >
                      <h3 className="mb-1 font-mono text-xs font-bold text-emerald-800">
                        {block.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-700">{block.text}</p>
                    </aside>
                  );
                }
                if (block.type === "image") {
                  return (
                    <figure key={`image-${blockIndex}`} className="my-2">
                      <Image
                        src={block.src}
                        alt={block.alt}
                        width={1200}
                        height={800}
                        className="h-auto w-full rounded-xl border border-slate-200 object-cover object-top"
                      />
                      {block.caption && (
                        <figcaption className="mt-2 text-center font-mono text-xs text-slate-500">
                          {block.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                }
                return (
                  <p key={`paragraph-${blockIndex}`} className="text-base leading-8 text-slate-700">
                    {block.text}
                  </p>
                );
              })}
              <PostNavigation previous={posts[index - 1]} next={posts[index + 1]} />
            </div>
          </div>
        </article>
      </Container>
    </>
  );
}