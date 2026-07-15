import { error } from "@sveltejs/kit";
import type { NewsItem } from "@/data/News";
import { api } from "@/lib/eden/server";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
	const res = await api.news({ id: params.slug }).get();

	if (!res.data || !("success" in res.data) || !res.data.success) {
		error(404, "Berita tidak ditemukan");
	}

	return { news: res.data.data as NewsItem };
};
