import {
	createDirectus,
	readItem,
	readItems,
	readSingleton,
	rest,
	createItem,
	updateItem,
	staticToken,
	withToken,
} from '@directus/sdk';
import type { Schema } from '~/types/schema';

const createClient = () =>
	createDirectus<Schema>(process.env.DIRECTUS_URL as string)
		.with(rest())
		.with(staticToken(process.env.DIRECTUS_SERVER_TOKEN as string));

let client: ReturnType<typeof createClient> | undefined;

// Created on first use, not at import: on Cloudflare Workers process.env is only filled once a request arrives.
const directusServer = {
	request: ((...args) => (client ??= createClient()).request(...args)) as ReturnType<typeof createClient>['request'],
};

export { directusServer, readItem, readItems, readSingleton, createItem, updateItem, withToken };
