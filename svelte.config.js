import path from "node:path";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

const isVercel = !!process.env.VERCEL;

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: isVercel
			? (
				await import("@sveltejs/adapter-vercel")
			).default({
				runtime: "nodejs22.x",
				images: {
					sizes: [320, 480, 640, 768, 1024, 1280, 1536, 1920],
					formats: ["image/avif", "image/webp"],
					minimumCacheTTL: 2678400,
					domains: [],
					remotePatterns: [
						{
							protocol: "https",
							hostname: "*.public.blob.vercel-storage.com",
						},
					],
				},
			})
			: (
				await import("@sveltejs/adapter-node")
			).default(),
		alias: {
			"@": path.resolve("./src"),
		},
	},
};

export default config;
