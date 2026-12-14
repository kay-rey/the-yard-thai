import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/restaurant-info";

export default function sitemap(): MetadataRoute.Sitemap {
	const currentDate = new Date().toISOString();

	return [
		{
			url: SITE_URL,
			lastModified: currentDate,
			changeFrequency: "weekly",
			priority: 1,
		},
		{
			url: `${SITE_URL}/menu`,
			lastModified: currentDate,
			changeFrequency: "weekly",
			priority: 0.9,
		},
		{
			url: `${SITE_URL}/catering`,
			lastModified: currentDate,
			changeFrequency: "monthly",
			priority: 0.8,
		},
	];
}
