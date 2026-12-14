import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Users, Calendar, Utensils, ArrowRight } from "lucide-react";
import CateringCarousel from "@/components/catering-carousel";
import { PHONE_HREF } from "@/lib/restaurant-info";

export default function CateringSection() {
	return (
		<section className="pt-4 pb-12 px-4 md:pt-8 md:pb-16 md:px-6 lg:px-8 bg-gradient-to-b from-muted/50 to-background">
			<div className="mx-auto max-w-6xl">
				{/* Header */}
				<div className="text-center mb-6 md:mb-8">
					<h2 className="text-4xl md:text-5xl lg:text-6xl text-accent mb-3 text-balance">
						Catering &amp; Special Events
					</h2>
					<div
						aria-hidden="true"
						className="mx-auto mb-4 h-0.5 w-16 rounded-full bg-gradient-to-r from-primary/30 via-primary to-primary/30"
					/>
					<p className="text-lg text-muted-foreground text-balance">
						Bring authentic Thai flavors to your special occasions
					</p>
				</div>

				{/* Main Content Grid */}
				<div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-2 lg:gap-12 mb-6 md:mb-12">
					{/* Left Column - Carousel */}
					<div className="order-2 lg:order-1 flex items-center min-h-[300px] md:min-h-[400px]">
						<CateringCarousel />
					</div>

					{/* Right Column - Content */}
					<div className="order-1 lg:order-2 flex flex-col justify-center">
						<div className="space-y-4 text-muted-foreground">
							<p className="text-lg leading-relaxed">
								Make your special events unforgettable with authentic Thai
								cuisine from The Yard Thai Cuisine. From intimate gatherings to
								large corporate events, we bring the authentic flavors of
								Thailand directly to your venue.
							</p>

							<p className="text-lg leading-relaxed">
								Our experienced team creates customized menus that perfectly
								complement your occasion, ensuring every guest experiences the
								rich, complex flavors that make Thai cuisine so beloved.
							</p>
						</div>

						{/* Call to Action */}
						<div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mt-8">
							<Button
								variant="default"
								size="lg"
								asChild
								className="w-full sm:w-auto text-base sm:text-lg font-bold"
							>
								<a href={PHONE_HREF}>
									<Phone className="h-5 w-5" />
									<span>Call for Catering</span>
								</a>
							</Button>
							<Button
								variant="outline"
								size="lg"
								asChild
								className="w-full sm:w-auto text-base sm:text-lg font-bold"
							>
								<Link href="/catering">
									<span>View Catering &amp; Gallery</span>
									<ArrowRight className="h-5 w-5" />
								</Link>
							</Button>
						</div>
					</div>
				</div>

				{/* Event Types Grid */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					<Card className="group hover:shadow-lg transition-shadow duration-200 bg-white">
						<CardContent className="p-6 text-center">
							<div className="mb-4 flex justify-center">
								<div className="p-3 rounded-full bg-primary/20">
									<Users className="h-8 w-8 text-accent" />
								</div>
							</div>
							<h3 className="text-xl font-medium mb-2 text-accent">
								Corporate Events
							</h3>
							<p className="text-muted-foreground">
								Professional catering for business meetings, conferences, and
								corporate gatherings
							</p>
						</CardContent>
					</Card>

					<Card className="group hover:shadow-lg transition-shadow duration-200 bg-white">
						<CardContent className="p-6 text-center">
							<div className="mb-4 flex justify-center">
								<div className="p-3 rounded-full bg-primary/20">
									<Calendar className="h-8 w-8 text-accent" />
								</div>
							</div>
							<h3 className="text-xl font-medium mb-2 text-accent">
								Private Parties
							</h3>
							<p className="text-muted-foreground">
								Birthday celebrations, anniversaries, and intimate gatherings
								with authentic Thai flavors
							</p>
						</CardContent>
					</Card>

					<Card className="group hover:shadow-lg transition-shadow duration-200 bg-white">
						<CardContent className="p-6 text-center">
							<div className="mb-4 flex justify-center">
								<div className="p-3 rounded-full bg-primary/20">
									<Utensils className="h-8 w-8 text-accent" />
								</div>
							</div>
							<h3 className="text-xl font-medium mb-2 text-accent">
								Special Occasions
							</h3>
							<p className="text-muted-foreground">
								Weddings, graduations, and milestone celebrations with
								customizable Thai menus
							</p>
						</CardContent>
					</Card>
				</div>
			</div>
		</section>
	);
}
