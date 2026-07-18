import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogExplorer } from "@/components/blog/blog-explorer";
import { Container } from "@/components/common/container";
import { Reveal } from "@/components/motion/reveal";
import { blogCategories, blogPosts, categoryToSlug, slugToCategory } from "@/data/blog-posts";

type Props = {
  params: Promise<{ categoria: string }>;
};

export function generateStaticParams() {
  return blogCategories.map((categoria) => ({
    categoria: categoryToSlug(categoria),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria } = await params;
  const resolved = slugToCategory(categoria);
  if (!resolved) return {};

  return {
    title: `Artigos de ${resolved}`,
    description: `Artigos jurídicos sobre Direito ${resolved} publicados pela Baffi & Monteiro Advocacia.`,
  };
}

export default async function BlogCategoryPage({ params }: Props) {
  const { categoria } = await params;
  const resolved = slugToCategory(categoria);

  if (!resolved) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-16 pt-40 lg:pt-48">
        <div className="noise-overlay" />
        <Container className="relative">
          <Reveal direction="up">
            <span className="section-label">Blog Jurídico · Categoria</span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h1 className="mt-6 font-display text-4xl text-cream sm:text-5xl">
              Direito {resolved}
            </h1>
          </Reveal>
        </Container>
      </section>

      <section className="relative border-t border-gold/10 bg-ink-soft py-20">
        <Container>
          <BlogExplorer posts={blogPosts} initialCategory={resolved} />
        </Container>
      </section>
    </>
  );
}
