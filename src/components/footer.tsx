import Link from "next/link";
import { Instagram, MapPin, Phone } from "lucide-react";
import StoreStatusBadge from "@/components/store-status-badge";
import {
	ADDRESS,
	GOOGLE_MAPS_URL,
	HOURS_DISPLAY,
	PHONE_DISPLAY,
	PHONE_HREF,
	RESTAURANT_NAME,
	SOCIAL_LINKS,
	TAGLINE,
	TOAST_ORDER_URL,
} from "@/lib/restaurant-info";

export default function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="bg-foreground text-background">
			<div className="container mx-auto px-4 py-10">
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center sm:text-left">
					{/* Restaurant Info & Address */}
					<div className="space-y-3">
						<h3 className="text-xl text-background">{RESTAURANT_NAME}</h3>
						<p className="text-background/90 text-md font-parisienne">
							{TAGLINE}
						</p>
						<div className="space-y-1.5 text-sm text-background/85 pt-1">
							<p>
								<a
									href={GOOGLE_MAPS_URL}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center justify-center sm:justify-start gap-1.5 hover:text-primary transition-colors"
								>
									<MapPin className="h-4 w-4 shrink-0" />
									<span>{ADDRESS.full}</span>
								</a>
							</p>
							<p>
								<a
									href={PHONE_HREF}
									className="inline-flex items-center justify-center sm:justify-start gap-1.5 hover:text-primary transition-colors"
								>
									<Phone className="h-4 w-4 shrink-0" />
									<span>{PHONE_DISPLAY}</span>
								</a>
							</p>
						</div>
					</div>

					{/* Hours */}
					<div className="space-y-4">
						<div className="flex items-center justify-center sm:justify-start space-x-3">
							<h4 className="text-lg text-background">Hours</h4>
							<StoreStatusBadge variant="dark" />
						</div>

						<div className="text-background/90 text-sm space-y-1.5">
							{HOURS_DISPLAY.map((row) => (
								<p key={row.days}>
									<span className="font-semibold">{row.days}:</span>{" "}
									{row.hours}
								</p>
							))}
						</div>
					</div>

					{/* Quick Links */}
					<div className="space-y-4">
						<h4 className="text-lg text-background">Explore</h4>
						<ul className="space-y-2 text-sm text-background/90">
							<li>
								<Link
									href="/"
									className="hover:text-primary transition-colors"
								>
									Home
								</Link>
							</li>
							<li>
								<Link
									href="/menu"
									className="hover:text-primary transition-colors"
								>
									Our Menu
								</Link>
							</li>
							<li>
								<Link
									href="/catering"
									className="hover:text-primary transition-colors"
								>
									Catering &amp; Events
								</Link>
							</li>
							<li>
								<a
									href={TOAST_ORDER_URL}
									target="_blank"
									rel="noopener noreferrer"
									className="hover:text-primary transition-colors font-semibold"
								>
									Order Online (Toast)
								</a>
							</li>
						</ul>
					</div>

					{/* Social Media */}
					<div className="space-y-4">
						<h4 className="text-lg text-background">Follow Us</h4>
						<div className="flex justify-center sm:justify-start space-x-4">
							<a
								href={SOCIAL_LINKS.instagram}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-1.5 text-background/90 hover:text-primary transition-colors text-sm"
								aria-label="Follow us on Instagram"
							>
								<Instagram className="h-5 w-5" />
								<span>Instagram</span>
							</a>
							<a
								href={SOCIAL_LINKS.yelp}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-1.5 text-background/90 hover:text-primary transition-colors text-sm"
								aria-label="Find us on Yelp"
							>
								<MapPin className="h-5 w-5" />
								<span>Yelp</span>
							</a>
						</div>
					</div>
				</div>

				{/* Bottom Bar */}
				<div className="border-t border-background/30 mt-8 pt-6">
					<div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
						<p className="text-background/80 text-sm">
							© {currentYear} {RESTAURANT_NAME}. All rights reserved.
						</p>
						<p>
							<a
								href="https://kevbreyes.com/"
								target="_blank"
								rel="noopener noreferrer"
								className="text-sm text-background/80 hover:text-primary transition-colors"
							>
								Made by 🐨
							</a>
						</p>
					</div>
				</div>
			</div>
		</footer>
	);
}
