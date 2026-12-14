import TopAddressBar from "@/components/top-address-bar";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollAnimator from "@/components/scroll-animator";
import { Analytics } from "@vercel/analytics/next";
import { generateRestaurantStructuredData } from "@/lib/structured-data";
import { SanityLive } from "@/sanity/lib/live";

export default function SiteLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(generateRestaurantStructuredData()),
				}}
			/>
			<TopAddressBar />
			<Navbar />
			<main>{children}</main>
			<Footer />
			<ScrollAnimator />
			<Analytics />
			<SanityLive />
		</>
	);
}
