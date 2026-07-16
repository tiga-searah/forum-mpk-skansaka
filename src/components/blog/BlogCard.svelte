<script lang="ts">
import ArrowRight from "@lucide/svelte/icons/arrow-right";
import Clock from "@lucide/svelte/icons/clock";
import Newspaper from "@lucide/svelte/icons/newspaper";
import User from "@lucide/svelte/icons/user";
import { marked } from "marked";
import type { NewsItem } from "@/data/News";
import { getImageSrcset, getOptimizedImageUrl } from "@/lib/utils";

let { news, searchQuery = "" }: { news: NewsItem; searchQuery?: string } =
	$props();

const excerptHtml = $derived(
	marked.parse(news.excerpt || "", {
		async: false,
	}) as string,
);

const imageSrc = $derived(getOptimizedImageUrl(news.image, 640));
const imageSrcset = $derived(getImageSrcset(news.image, 768));

function highlightText(text: string, query: string) {
	if (!query) return text;
	// Escape text to prevent XSS since we're using {@html}
	const safeText = text
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#039;");

	const parts = safeText.split(
		new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"),
	);
	return parts
		.map((part) =>
			part.toLowerCase() === query.toLowerCase()
				? `<span class="text-blue-600 font-bold bg-blue-50 rounded-sm px-0.5">${part}</span>`
				: part,
		)
		.join("");
}
</script>

<article class="group flex flex-col bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
    <div class="relative aspect-video overflow-hidden">
        {#if news.image}
            <img
                src={imageSrc}
                srcset={imageSrcset}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                alt={news.title}
                loading="lazy"
                decoding="async"
                class="object-cover w-full h-full"
            />
        {:else}
            <div class="w-full h-full bg-linear-to-br from-primary/20 via-primary/10 to-background flex items-center justify-center">
                <Newspaper class="w-8 h-8 text-primary/40" />
            </div>
        {/if}
        <div class="absolute top-4 left-4 bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
            {news.category?.toUpperCase() || "BERITA"}
        </div>
    </div>
    <div class="p-6 flex flex-col flex-1">
        <div class="flex items-center text-xs text-muted-foreground mb-3 gap-4">
            <span class="flex items-center gap-1.5"><Clock class="w-3.5 h-3.5" /> {news.date}</span>
            <span class="-ml-2 -mr-2">|</span>
            <span class="flex items-center gap-1.5"><User class="w-3.5 h-3.5" /> {news.author}</span>
        </div>
        <h2 class="text-xl font-bold text-foreground mb-3 line-clamp-2 leading-tight">
            <a href={`/blog/${news.id}`} class="hover:text-primary transition-colors">{@html highlightText(news.title, searchQuery)}</a>
        </h2>
        <div class="text-sm text-muted-foreground line-clamp-3 mb-6 flex-1 prose-excerpt">{@html searchQuery ? highlightText(news.excerpt, searchQuery) : excerptHtml}</div>
        <a
            href={`/blog/${news.id}`}
            class="inline-flex items-center text-sm font-bold text-primary group/link"
        >
            Baca Selengkapnya
            <ArrowRight class="ml-2 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
        </a>
    </div>
</article>

<style>
  .prose-excerpt :global(p) {
    margin: 0;
    display: inline;
  }

  .prose-excerpt :global(img) {
    display: none;
  }

  .prose-excerpt :global(h1),
  .prose-excerpt :global(h2),
  .prose-excerpt :global(h3),
  .prose-excerpt :global(h4),
  .prose-excerpt :global(h5),
  .prose-excerpt :global(h6) {
    font-size: 1em;
    margin: 0;
    display: inline;
    font-weight: bold;
  }
</style>
