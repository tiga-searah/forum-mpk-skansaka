import { error, redirect } from "@sveltejs/kit";
import { env } from "$env/dynamic/private";
import type { RequestHandler } from "./$types";

export const GET: RequestHandler = ({ params }) => {
	const path = params.path;
	const baseUrl = env.BLOB_BASE_URL;

	if (!baseUrl) {
		error(500, "BLOB_BASE_URL is not configured");
	}

	redirect(302, `${baseUrl}/images/${path}`);
};
