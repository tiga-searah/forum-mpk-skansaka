<script lang="ts">
import Clock from "@lucide/svelte/icons/clock";
import Search from "@lucide/svelte/icons/search";
import BlogCard from "@/components/blog/BlogCard.svelte";
import BlogHeader from "@/components/blog/BlogHeader.svelte";
import Footer from "@/components/layout/Footer.svelte";
import Navbar from "@/components/layout/Navbar.svelte";
import { goto } from "$app/navigation";
import type { PageData } from "./$types";

let { data }: { data: PageData } = $props();

let query = $state("");
$effect(() => {
	query = data.searchQuery;
});
let debounceTimer: ReturnType<typeof setTimeout>;

function onInput() {
	clearTimeout(debounceTimer);
	debounceTimer = setTimeout(() => {
		const q = query.trim();
		goto(q ? `/blog?q=${encodeURIComponent(q)}` : "/blog", {
			keepFocus: true,
			noScroll: true,
		});
	}, 500);
}
</script>

<Navbar />
<main class="flex-1 bg-background">
    <BlogHeader />

    <!-- Search Bar -->
    <section class="py-10 border-b border-border/40 bg-muted/30">
        <div class="container mx-auto px-4">
            <form action="/blog" method="GET" class="max-w-2xl mx-auto relative group">
                <div class="relative">
                    <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        name="q"
                        bind:value={query}
                        oninput={onInput}
                        placeholder="Cari berita atau artikel..."
                        class="w-full h-14 pl-12 pr-4 rounded-2xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-base shadow-sm"
                    />
                    <button
                        type="submit"
                        class="absolute right-2 top-2 h-10 px-6 bg-primary text-white rounded-xl font-bold text-sm hover:bg-primary/90 transition-colors shadow-sm"
                    >
                        Cari
                    </button>
                </div>
            </form>
            {#if data.searchQuery}
                <div class="mt-6 text-center">
                    <p class="text-muted-foreground">
                        Menampilkan hasil pencarian untuk: <span class="text-foreground font-bold italic">"{data.searchQuery}"</span>
                        <a href="/blog" class="ml-2 text-primary hover:underline font-medium text-sm">Hapus filter</a>
                    </p>
                </div>
            {/if}
        </div>
    </section>

    <!-- News List -->
    <section class="py-16 sm:py-20">
        <div class="container mx-auto px-4">
            {#if data.newsItems.length > 0}
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {#each data.newsItems as news}
                        <BlogCard {news} searchQuery={data.searchQuery} />
                    {/each}
                </div>
            {:else}
                <div class="text-center py-20">
                    <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                        <Clock class="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h2 class="text-xl font-bold text-foreground mb-2">
                        {data.searchQuery ? "Hasil tidak ditemukan" : "Belum ada berita"}
                    </h2>
                    <p class="text-muted-foreground">
                        {data.searchQuery
                            ? "Coba gunakan kata kunci lain atau hapus filter pencarian."
                            : "Silakan kembali lagi nanti untuk informasi terbaru."}
                    </p>
                </div>
            {/if}
        </div>
    </section>
</main>
<Footer />

<style>
    main {
        min-height: calc(100vh - 4rem - 300px);
    }
</style>
