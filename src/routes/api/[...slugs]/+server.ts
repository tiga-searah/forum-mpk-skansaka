import { app } from "@/api/elysia";
import type { RequestHandler } from "./$types";

const handle: RequestHandler = ({ request }) => app.handle(request);

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const DELETE = handle;
export const PATCH = handle;
