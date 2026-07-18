import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";

import { Container } from "@/components/common/container";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink, siteConfig } from "@/config/site.config";
import { blogPosts, categoryToSlug, getBlogPostBySlug } from "@/data/blog-posts";
import { formatDate } from "@/lib/format-date";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: siteConfig.name },
  };

  return (
    <article className="relative bg-ink pb-24 pt-40 lg:pt-48">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="noise-overlay opacity-[0.03]" />

      <Container className="max-w-3xl">
        <Reveal direction="up">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-mist hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar para o blog
          </Link>
        </Reveal>

        <Reveal direction="up" delay={0.06}>
          <div className="mt-8 flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.2em] text-gold">
            <Link
              href={`/blog/categoria/${categoryToSlug(post.category)}`}
              className="hover:text-gold-soft"
            >
              {post.category}
            </Link>
            <span className="h-1 w-1 rounded-full bg-gold/50" />
            <span className="text-mist">{post.readTime}</span>
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.12}>
          <h1 className="mt-5 font-display text-4xl leading-[1.1] text-cream sm:text-5xl">
            {post.title}
          </h1>
        </Reveal>

        <Reveal direction="up" delay={0.18}>
          <div className="mt-6 flex items-center gap-3 border-y border-cream/10 py-4 text-sm text-mist">
            <span className="text-cream">{post.author}</span>
            <span className="h-1 w-1 rounded-full bg-mist/50" />
            <span>{formatDate(post.date)}</span>
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.24} className="mt-10 flex flex-col gap-6">
          {post.content.map((paragraph, index) => (
            <p key={index} className="text-base leading-[1.9] text-cream/85">
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal direction="up" delay={0.3}>
          <div className="mt-14 flex flex-col gap-4 border border-gold/15 bg-ink-soft p-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-lg text-cream">
              Precisa de orientação sobre {post.category.toLowerCase()}?
            </p>
            <Button asChild>
              <a
                href={buildWhatsAppLink(
                  `Olá! Li o artigo "${post.title}" e gostaria de conversar sobre meu caso.`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                Falar no WhatsApp
              </a>
            </Button>
          </div>
        </Reveal>
      </Container>
    </article>
  );
}
