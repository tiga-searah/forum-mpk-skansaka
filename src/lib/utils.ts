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

const VERCEL_IMAGE_WIDTHS = [320, 480, 640, 768, 1024, 1280, 1536, 1920];

export function getOptimizedImageUrl(
	path: string | undefined | null,
	width = 600,
	_height = 800,
	quality = 75,
) {
	const url = getImageUrl(path);
	if (!url) return "";
	if (url.startsWith("data:") || url.startsWith("blob:")) return url;
	if (import.meta.env.DEV) return url;

	const w =
		VERCEL_IMAGE_WIDTHS.find((size) => size >= width) ??
		VERCEL_IMAGE_WIDTHS[VERCEL_IMAGE_WIDTHS.length - 1];
	const q = Math.min(100, Math.max(1, Math.round(quality)));
	return `/_vercel/image?url=${encodeURIComponent(url)}&w=${w}&q=${q}`;
}

export function getImageSrcset(
	path: string | undefined | null,
	maxWidth = 1920,
	quality = 75,
) {
	const url = getImageUrl(path);
	if (!url) return "";
	if (url.startsWith("data:") || url.startsWith("blob:")) return "";
	if (import.meta.env.DEV) return "";

	const widths = VERCEL_IMAGE_WIDTHS.filter((w) => w <= maxWidth);
	if (widths.length === 0) widths.push(VERCEL_IMAGE_WIDTHS[0]);
	return widths
		.map((w) => `${getOptimizedImageUrl(path, w, undefined, quality)} ${w}w`)
		.join(", ");
}
