import { marked } from "marked";
import type { NewsItem } from "@/data/News";
import { api } from "@/lib/eden/server";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
	const [heroRes, commRes, execRes, periodRes, newsRes] = await Promise.all([
		api.config.hero.get(),
		api.config.commissions.get(),
		api.config.executive.get(),
		api.config.period.get(),
		api.news.get(),
	]);

	const rawNews: NewsItem[] =
		newsRes.data && "data" in newsRes.data && newsRes.data.data
			? (newsRes.data.data as NewsItem[])
			: [];

	const news = rawNews.map((item) => ({
		...item,
		excerptHtml: marked.parse(item.excerpt || "", { async: false }) as string,
	}));

	return {
		hero: heroRes.data?.data ?? null,
		commissions: commRes.data?.success ? commRes.data.data : [],
		executive: execRes.data?.success ? execRes.data.data : null,
		period: periodRes.data?.data ?? null,
		news,
	};
};
