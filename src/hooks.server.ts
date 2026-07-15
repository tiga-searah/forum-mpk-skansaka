import { env } from "$env/dynamic/private";

// SvelteKit loads .env into $env/dynamic/private, not process.env. A lot of our
// server code (firebase-admin, googleapis, @vercel/blob) reads process.env
// directly — including third-party libs we can't change — so mirror the private
// env into process.env once at startup so those reads resolve.
for (const [key, value] of Object.entries(env)) {
	if (value !== undefined && process.env[key] === undefined) {
		process.env[key] = value;
	}
}
