import type { Metadata } from "next";
import CateringPageContent from "./catering-page-content";
import { generateBreadcrumbStructuredData } from "@/lib/structured-data";
import { RESTAURANT_NAME, SITE_URL } from "@/lib/restaurant-info";

export const metadata: Metadata = {
	title: "Catering & Special Events",
	description:
		"Professional Thai catering services for corporate events, private parties, and special occasions in Agoura Hills, CA. Authentic Thai cuisine prepared fresh for your event. Call (818) 532-7272 for inquiries.",
	alternates: {
		canonical: "/catering",
	},
	keywords: [
		"Thai catering Agoura Hills",
		"corporate catering California",
		"private party catering",
		"special event catering",
		"Thai food catering",
		"authentic Thai catering",
		"event catering Agoura Hills",
		"wedding catering Thai",
		"business catering",
		"party catering Thai cuisine",
		"catering services Agoura Hills",
		"Thai restaurant catering",
		"custom menu catering",
		"professional catering",
		"catering delivery",
	],
	openGraph: {
		title: `Catering & Special Events | ${RESTAURANT_NAME}`,
		description:
			"Professional Thai catering services for corporate events, private parties, and special occasions in Agoura Hills, CA.",
		url: `${SITE_URL}/catering`,
		images: [
			{
				url: `${SITE_URL}/images/catering/catering-og.jpg`,
				width: 1200,
				height: 630,
				alt: "The Yard Thai Cuisine - Professional catering spread for special events",
			},
		],
	},
	twitter: {
		title: `Catering & Special Events | ${RESTAURANT_NAME}`,
		description:
			"Professional Thai catering services for corporate events, private parties, and special occasions in Agoura Hills, CA.",
		images: [`${SITE_URL}/images/catering/catering-og.jpg`],
	},
};

export default function CateringPage() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(generateBreadcrumbStructuredData("/catering")),
				}}
			/>
			<CateringPageContent />
		</>
	);
}
