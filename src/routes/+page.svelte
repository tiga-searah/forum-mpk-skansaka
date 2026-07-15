<script lang="ts">
import AboutMPKSection from "@/components/home/AboutMPKSection.svelte";
import CommissionsSection from "@/components/home/CommissionsSection.svelte";
import ExecutiveSection from "@/components/home/ExecutiveSection.svelte";
import HeroSection from "@/components/home/HeroSection.svelte";
import LiveMonitoring from "@/components/home/LiveMonitoring.svelte";
import NewsSection from "@/components/home/NewsSection.svelte";
import SocialFeed from "@/components/home/SocialFeed.svelte";
import Footer from "@/components/layout/Footer.svelte";
import Navbar from "@/components/layout/Navbar.svelte";
import type { PageData } from "./$types";

let { data }: { data: PageData } = $props();
</script>

<Navbar />
<main>
    <HeroSection hero={data.hero} />
    <LiveMonitoring />
    <AboutMPKSection />
    <NewsSection news={data.news} />
    <ExecutiveSection executive={data.executive} period={data.period} />
    <CommissionsSection commissions={data.commissions} />
    <SocialFeed />
</main>
<Footer />
