<script lang="ts">
import Footer from "@/components/layout/Footer.svelte";
import Navbar from "@/components/layout/Navbar.svelte";

let { children } = $props();
</script>

<Navbar isAdmin={true} />
{@render children()}
<Footer />

<style>
    :global(html) {
        scroll-padding-top: 100px;
    }
</style>
