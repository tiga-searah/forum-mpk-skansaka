import type { NewsItem } from "@/data/News";
import { api } from "@/lib/eden/server";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ url }) => {
	const searchQuery = url.searchParams.get("q") || "";

	const res = await api.news.get();
	const newsData: NewsItem[] =
		res.data && "data" in res.data && res.data.data
			? (res.data.data as NewsItem[])
			: [];

	let newsItems = newsData.filter(
		(item) =>
			item.category?.toLowerCase() === "berita" ||
			item.category?.toLowerCase() === "article" ||
			!item.category,
	);

	if (searchQuery) {
		const q = searchQuery.toLowerCase();
		newsItems = newsItems.filter(
			(item) =>
				item.title.toLowerCase().includes(q) ||
				item.excerpt.toLowerCase().includes(q),
		);
	}

	return { newsItems, searchQuery };
};
