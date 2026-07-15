<script lang="ts">
import BlogPost from "@/components/blog/BlogPost.svelte";
import Navbar from "@/components/layout/Navbar.svelte";
import type { PageData } from "./$types";

let { data }: { data: PageData } = $props();
</script>

<Navbar />
<main class="bg-white min-h-screen">
    <BlogPost news={data.news} />
</main>
