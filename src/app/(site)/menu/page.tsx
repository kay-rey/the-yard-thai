import type { Metadata } from "next";
import MenuSection from "@/components/menu-section";
import { getMenuItems } from "@/lib/menu-data";
import { generateBreadcrumbStructuredData } from "@/lib/structured-data";
import { RESTAURANT_NAME, SITE_URL } from "@/lib/restaurant-info";

export const metadata: Metadata = {
	title: "Menu - Authentic Thai Cuisine",
	description:
		"Explore our authentic Thai menu featuring pad thai, curries, noodles, soups, and traditional dishes. Fresh ingredients, traditional recipes, and vegetarian options at The Yard Thai Cuisine in Agoura Hills.",
	alternates: {
		canonical: "/menu",
	},
	keywords: [
		"Thai menu",
		"pad thai menu",
		"Thai curry menu",
		"noodle dishes",
		"Thai appetizers",
		"authentic Thai food",
		"Thai restaurant menu",
		"Agoura Hills menu",
		"traditional Thai dishes",
		"Thai cuisine menu",
		"Khao Soi Curry Noodle",
		"Pad See Eiw",
		"Tom Kha Soup",
		"Pad Kee Mao",
		"Papaya Salad",
		"Pineapple Fried Rice",
		"Yellow Curry",
		"Green Curry",
		"Spicy Eggplant",
		"Crab Fried Rice",
		"women-owned restaurant",
	],
	openGraph: {
		title: `Menu - Authentic Thai Cuisine | ${RESTAURANT_NAME}`,
		description:
			"Explore our authentic Thai menu featuring pad thai, curries, noodles, and traditional dishes crafted fresh in Agoura Hills.",
		url: `${SITE_URL}/menu`,
	},
	twitter: {
		title: `Menu - Authentic Thai Cuisine | ${RESTAURANT_NAME}`,
		description:
			"Explore our authentic Thai menu featuring pad thai, curries, noodles, and traditional dishes crafted fresh in Agoura Hills.",
	},
};

// Menu data is fetched via sanityFetch + SanityLive for automatic published updates
export default async function MenuPage() {
	const menuItems = await getMenuItems();

	return (
		<div className="min-h-screen bg-background">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(generateBreadcrumbStructuredData("/menu")),
				}}
			/>

			{/* Hero Section */}
			<section className="bg-gradient-to-b from-primary/10 to-background py-6 md:py-8">
				<div className="container mx-auto px-4 text-center">
					<h1 className="text-4xl md:text-6xl text-foreground mb-4">
						Our Menu
					</h1>
					<p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
						Authentic Thai cuisine crafted with fresh ingredients and
						traditional recipes
					</p>
				</div>
			</section>

			{/* Menu Content */}
			<MenuSection menuItems={menuItems} />
		</div>
	);
}
