import type { Metadata, Viewport } from "next";
import { Nunito_Sans, Parisienne } from "next/font/google";
import LocalFont from "next/font/local";
import "./globals.css";
import { RESTAURANT_NAME, SITE_URL } from "@/lib/restaurant-info";

const coolvetica = LocalFont({
	src: "./fonts/coolvetica-rg.otf",
	display: "swap",
	variable: "--font-coolvetica",
});

const nunitoSans = Nunito_Sans({
	variable: "--font-nunito-sans",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
});

const parisienne = Parisienne({
	variable: "--font-parisienne",
	subsets: ["latin"],
	weight: ["400"],
});

export const viewport: Viewport = {
	themeColor: "#f1a244",
};

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: `${RESTAURANT_NAME} - Authentic Thai Food in Agoura Hills`,
		template: `%s | ${RESTAURANT_NAME}`,
	},
	description:
		"Experience authentic Thai flavors with a modern twist at The Yard Thai Cuisine, a women-owned and operated restaurant in Agoura Hills, CA. Fresh ingredients, traditional recipes, and exceptional taste.",
	keywords: [
		"Thai restaurant",
		"Agoura Hills Thai food",
		"authentic Thai cuisine",
		"pad thai",
		"Thai curry",
		"best Thai restaurant",
		"Thai food near me",
		"Agoura Hills restaurant",
		"California Thai food",
		"traditional Thai recipes",
		"women-owned restaurant",
		"women-owned business",
	],
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	openGraph: {
		title: `${RESTAURANT_NAME} - Authentic Thai Food in Agoura Hills`,
		description:
			"Experience authentic Thai flavors with a modern twist at The Yard Thai Cuisine, a women-owned and operated restaurant in Agoura Hills, CA. Fresh ingredients, traditional recipes, and exceptional taste.",
		url: SITE_URL,
		siteName: RESTAURANT_NAME,
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: `${RESTAURANT_NAME} - Authentic Thai Food in Agoura Hills`,
		description:
			"Experience authentic Thai flavors with a modern twist at The Yard Thai Cuisine, a women-owned and operated restaurant in Agoura Hills, CA. Fresh ingredients, traditional recipes, and exceptional taste.",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${nunitoSans.variable} ${coolvetica.variable} ${parisienne.variable} antialiased`}
			>
				{children}
			</body>
		</html>
	);
}
