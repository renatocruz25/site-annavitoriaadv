import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { BlogPost } from "@/data/blog-posts";
import { formatDate } from "@/lib/format-date";

export function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card-lift group flex h-full flex-col justify-between gap-8 border border-gold/10 bg-ink-soft p-7 sm:p-8"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.2em] text-gold">
          <span>{post.category}</span>
          <span className="h-1 w-1 rounded-full bg-gold/50" />
          <span className="text-mist">{post.readTime}</span>
        </div>
        <h3 className="font-display text-xl leading-snug text-cream transition-colors duration-300 group-hover:text-gold-soft sm:text-2xl">
          {post.title}
        </h3>
        <p className="text-sm leading-relaxed text-mist">{post.excerpt}</p>
      </div>

      <div className="flex items-center justify-between border-t border-cream/10 pt-5 text-xs text-mist">
        <span>{formatDate(post.date)}</span>
        <ArrowUpRight className="h-4 w-4 text-gold transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
      </div>
    </Link>
  );
}
