import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
	MapPin,
	Navigation,
	Phone,
	Clock,
	ExternalLink,
	Utensils,
} from "lucide-react";
import StoreStatusBadge from "@/components/store-status-badge";
import {
	ADDRESS,
	APPLE_MAPS_URL,
	GOOGLE_MAPS_URL,
	HOURS_DISPLAY,
	PHONE_DISPLAY,
	PHONE_HREF,
	SOCIAL_LINKS,
	TOAST_ORDER_URL,
} from "@/lib/restaurant-info";

export default function LocationSection() {
	return (
		<section className="py-12 md:py-16 px-4 md:px-6 lg:px-8 bg-background border-t border-border/60">
			<div className="mx-auto max-w-6xl">
				<div className="text-center mb-10">
					<h2 className="text-4xl md:text-5xl text-accent mb-3 text-balance">
						Visit Us in Agoura Hills
					</h2>
					<div
						aria-hidden="true"
						className="mx-auto mb-4 h-0.5 w-16 rounded-full bg-gradient-to-r from-primary/30 via-primary to-primary/30"
					/>
					<p className="text-lg text-muted-foreground text-balance">
						Stop by for lunch or dinner, enjoy our outdoor patio, or order ahead
						for quick pickup
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
					{/* Address & Directions Card */}
					<Card className="bg-white border border-border shadow-sm">
						<CardContent className="p-6 md:p-8 flex flex-col justify-between h-full space-y-6">
							<div className="space-y-4">
								<div className="flex items-center gap-3">
									<div className="p-2.5 rounded-full bg-primary/20 text-accent">
										<MapPin className="h-6 w-6" />
									</div>
									<h3 className="text-2xl text-foreground">
										Location &amp; Contact
									</h3>
								</div>

								<div className="space-y-1 text-base md:text-lg">
									<p className="font-semibold text-foreground">
										{ADDRESS.street}
									</p>
									<p className="text-muted-foreground">
										{ADDRESS.city}, {ADDRESS.state} {ADDRESS.zip}
									</p>
								</div>

								<div className="flex items-center gap-2 text-muted-foreground text-sm">
									<Utensils className="h-4 w-4 text-accent shrink-0" />
									<span>
										Dine-In • Outdoor Patio Seating • Takeout • Online Delivery
									</span>
								</div>
							</div>

							<div className="flex flex-wrap gap-3 pt-2">
								<Button asChild variant="default" className="font-bold">
									<a
										href={GOOGLE_MAPS_URL}
										target="_blank"
										rel="noopener noreferrer"
									>
										<Navigation className="h-4 w-4" />
										<span>Google Maps</span>
									</a>
								</Button>
								<Button asChild variant="outline" className="font-bold">
									<a
										href={APPLE_MAPS_URL}
										target="_blank"
										rel="noopener noreferrer"
									>
										<MapPin className="h-4 w-4" />
										<span>Apple Maps</span>
									</a>
								</Button>
								<Button asChild variant="outline" className="font-bold">
									<a href={PHONE_HREF}>
										<Phone className="h-4 w-4" />
										<span>{PHONE_DISPLAY}</span>
									</a>
								</Button>
							</div>
						</CardContent>
					</Card>

					{/* Hours & Ordering Card */}
					<Card className="bg-white border border-border shadow-sm">
						<CardContent className="p-6 md:p-8 flex flex-col justify-between h-full space-y-6">
							<div className="space-y-4">
								<div className="flex flex-wrap items-center justify-between gap-2">
									<div className="flex items-center gap-3">
										<div className="p-2.5 rounded-full bg-primary/20 text-accent">
											<Clock className="h-6 w-6" />
										</div>
										<h3 className="text-2xl text-foreground">Opening Hours</h3>
									</div>
									<StoreStatusBadge variant="light" />
								</div>

								<dl className="space-y-2.5 text-sm md:text-base">
									{HOURS_DISPLAY.map((row) => (
										<div
											key={row.days}
											className="flex flex-col sm:flex-row sm:justify-between gap-0.5 border-b border-border/50 pb-2 last:border-b-0 last:pb-0"
										>
											<dt className="font-semibold text-foreground">
												{row.days}
											</dt>
											<dd className="text-muted-foreground">{row.hours}</dd>
										</div>
									))}
								</dl>
							</div>

							<div className="flex flex-wrap items-center gap-3 pt-2">
								<Button asChild variant="default" className="font-bold">
									<Link
										href={TOAST_ORDER_URL}
										target="_blank"
										rel="noopener noreferrer"
									>
										<span>Order Online on Toast</span>
										<ExternalLink className="h-4 w-4" />
									</Link>
								</Button>
								<Button asChild variant="ghost" className="font-semibold">
									<a
										href={SOCIAL_LINKS.yelp}
										target="_blank"
										rel="noopener noreferrer"
									>
										<span>Reviews on Yelp</span>
									</a>
								</Button>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</section>
	);
}
