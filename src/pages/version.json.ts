import type { APIRoute } from 'astro';

export const GET: APIRoute = () => new Response(JSON.stringify({
  commit: process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.GITHUB_SHA ?? 'local',
}), { headers: { 'Content-Type': 'application/json' } });
