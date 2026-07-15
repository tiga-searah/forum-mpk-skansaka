import path from "node:path";
import { enhancedImages } from "@sveltejs/enhanced-img";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [tailwindcss(), enhancedImages(), sveltekit()],
	ssr: {
		noExternal: ["@vercel/blob", "elysia"],
	},
	resolve: {
		alias: {
			undici: path.resolve("./src/lib/undici-shim.js"),
		},
	},
});
