import type { Metadata } from "next";

import { BlogExplorer } from "@/components/blog/blog-explorer";
import { Container } from "@/components/common/container";
import { SectionBackgroundImage } from "@/components/common/section-background-image";
import { Reveal } from "@/components/motion/reveal";
import { blogPosts } from "@/data/blog-posts";

export const metadata: Metadata = {
  title: "Blog Jurídico",
  description:
    "Artigos sobre Direito Trabalhista, Previdenciário, Cível e de Família escritos pela equipe da Baffi & Monteiro Advocacia.",
};

export default function BlogPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 lg:pt-48">
        <SectionBackgroundImage
          src="/images/blog-bg.png"
          alt="Sala de reuniões da Baffi & Monteiro Advocacia"
          overlay="darker"
          priority
        />
        <Container className="relative z-10">
          <Reveal direction="up">
            <span className="section-label">Blog Jurídico</span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h1 className="mt-6 max-w-2xl font-display text-4xl leading-[1.08] text-cream sm:text-5xl lg:text-6xl">
              Conteúdo para você entender seus direitos.
            </h1>
          </Reveal>
          <Reveal direction="up" delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
              Artigos escritos pela nossa equipe sobre Direito Trabalhista,
              Previdenciário, Cível e de Família.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="relative border-t border-gold/10 bg-ink-soft py-20">
        <Container>
          <BlogExplorer posts={blogPosts} />
        </Container>
      </section>
    </>
  );
}
