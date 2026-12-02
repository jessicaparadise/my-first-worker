/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

export default {
	async fetch(request, env, ctx) {
		let count = await env.MY_KV.get("visits");
		count = Number(count || 0) + 1;
		await env.MY_KV.put("visits", String(count));
		console.log("count is", count);
		return new Response('Hello from Jessica\'s first worker! You are visitor number ' + count);
	},
};
