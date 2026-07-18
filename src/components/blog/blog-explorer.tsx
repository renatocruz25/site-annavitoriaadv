"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { BlogPostCard } from "@/components/blog/blog-post-card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/data/blog-posts";
import { blogCategories } from "@/data/blog-posts";

export function BlogExplorer({
  posts,
  initialCategory = "Todas",
}: {
  posts: BlogPost[];
  initialCategory?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);

  const categories = ["Todas", ...blogCategories];

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        category === "Todas" || post.category === category;
      const matchesQuery =
        query.trim().length === 0 ||
        `${post.title} ${post.excerpt}`
          .toLowerCase()
          .includes(query.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [posts, query, category]);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar artigos..."
            className="pl-11"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={cn(
                "border px-4 py-2 text-xs uppercase tracking-[0.15em] transition-colors",
                category === item
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-cream/15 text-mist hover:border-gold/40 hover:text-cream"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="border border-dashed border-cream/15 p-12 text-center text-sm text-mist">
          Nenhum artigo encontrado para essa busca.
        </p>
      )}
    </div>
  );
}
