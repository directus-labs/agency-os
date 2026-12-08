// Cloudflare Workers hand vars and secrets to each request instead of process.env, so copy them over for the
// server code that reads process.env. Does nothing on other hosts.
export default defineNitroPlugin((nitroApp) => {
	nitroApp.hooks.hook('request', (event) => {
		const env = event.context.cloudflare?.env as Record<string, unknown> | undefined;
		if (!env) return;

		for (const [key, value] of Object.entries(env)) {
			if (typeof value === 'string') process.env[key] ??= value;
		}
	});
});
