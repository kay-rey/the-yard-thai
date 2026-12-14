import { sanityFetch } from "@/sanity/lib/live";
import { menuItemsQuery } from "@/lib/sanity/queries";

// Type definitions
export interface MenuItem {
	_id: string;
	name: string;
	description: string;
	price: number;
	category: string;
	spicy?: boolean;
	vegetarian?: boolean;
	popular?: boolean;
	glutenFree?: boolean;
	image?: {
		asset: {
			_id: string;
			url: string;
		};
	};
	imageAlt?: string;
	slug: {
		current: string;
	};
}

// Re-export the Category type from the data file
export type { Category } from "@/data/categories";

// Load menu data from Sanity using sanityFetch for live published content updates
export async function getMenuItems(): Promise<MenuItem[]> {
	const { data } = await sanityFetch({ query: menuItemsQuery });
	return (data as MenuItem[]) ?? [];
}
