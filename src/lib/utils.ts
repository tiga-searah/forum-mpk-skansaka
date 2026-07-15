import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, "child"> : T;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any }
	? Omit<T, "children">
	: T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & {
	ref?: U | null;
};

export function getImageUrl(path: string | undefined | null) {
	if (!path) return "";
	if (
		path.startsWith("http") ||
		path.startsWith("/") ||
		path.startsWith("data:") ||
		path.startsWith("blob:")
	) {
		return path;
	}
	return `/i/${path}`;
}

// ponytail: Astro's /_image endpoint is gone after the SvelteKit migration.
// Return the raw URL; blob/remote images are served unoptimized. Width/height
// args kept for call-site compatibility. Add a Vercel image proxy here if
// payload size becomes a problem.
export function getOptimizedImageUrl(
	path: string | undefined | null,
	_width = 600,
	_height = 800,
	_format = "webp",
) {
	return getImageUrl(path);
}
