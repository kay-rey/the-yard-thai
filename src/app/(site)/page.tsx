import type { Metadata } from "next";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import FeaturedSection from "@/components/featured-section";
import CateringSection from "@/components/catering-section";
import LocationSection from "@/components/location-section";
import { RESTAURANT_NAME, SITE_URL } from "@/lib/restaurant-info";

export const metadata: Metadata = {
	title: {
		absolute: `${RESTAURANT_NAME} - Authentic Thai Food in Agoura Hills, CA`,
	},
	description:
		"Experience authentic Thai cuisine in Agoura Hills at The Yard Thai Cuisine, a women-owned and operated restaurant. Fresh ingredients, traditional recipes, dine-in, takeout, and catering at 5889 Kanan Rd. Call (818) 532-7272.",
	alternates: {
		canonical: "/",
	},
	keywords: [
		"Thai restaurant Agoura Hills",
		"best Thai food near me",
		"authentic Thai cuisine California",
		"pad thai Agoura Hills",
		"Thai curry restaurant",
		"Agoura Hills dining",
		"Thai food delivery",
		"restaurant reservations",
		"family Thai restaurant",
		"traditional Thai recipes",
		"Westlake Village Thai",
		"Calabasas Thai food",
		"Ventura County restaurant",
		"Malibu Thai cuisine",
		"Khao Soi Curry Noodle",
		"Pad See Eiw",
		"Tom Kha Soup",
		"Pad Kee Mao",
		"Papaya Salad",
		"Pineapple Fried Rice",
		"women-owned restaurant",
		"women-owned business",
		"Thai catering Agoura Hills",
	],
	openGraph: {
		title: `${RESTAURANT_NAME} - Authentic Thai Food in Agoura Hills, CA`,
		description:
			"Experience authentic Thai cuisine in Agoura Hills at The Yard Thai Cuisine, a women-owned and operated restaurant. Fresh ingredients, traditional recipes, and exceptional taste.",
		url: SITE_URL,
	},
	twitter: {
		title: `${RESTAURANT_NAME} - Authentic Thai Food in Agoura Hills, CA`,
		description:
			"Experience authentic Thai cuisine in Agoura Hills at The Yard Thai Cuisine, a women-owned and operated restaurant. Fresh ingredients, traditional recipes, and exceptional taste.",
	},
};

export default function Home() {
	return (
		<div>
			<HeroSection />
			<AboutSection />
			<FeaturedSection />
			<CateringSection />
			<LocationSection />
		</div>
	);
}
