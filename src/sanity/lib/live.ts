// Querying with "sanityFetch" will keep content automatically updated
// Before using it, import and render "<SanityLive />" in your layout, see
// https://github.com/sanity-io/next-sanity#live-content-api for more information.
import { defineLive } from "next-sanity/live";
import { client } from "./client";

const token = process.env.SANITY_API_READ_TOKEN;

const config: Parameters<typeof defineLive>[0] = {
	client,
};

// Keep read token server-only; never expose SANITY_API_READ_TOKEN to the browser
if (token) {
	config.serverToken = token;
}

export const { sanityFetch, SanityLive } = defineLive(config);
