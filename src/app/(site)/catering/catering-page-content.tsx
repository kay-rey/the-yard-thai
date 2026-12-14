import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
	Phone,
	Users,
	Calendar,
	Utensils,
	CheckCircle,
	Package,
	Clock,
	Sparkles,
} from "lucide-react";
import CateringGallery from "@/components/catering-gallery";
import CateringInquiryForm from "@/components/catering-inquiry-form";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/restaurant-info";

export default function CateringPageContent() {
	return (
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<section className="bg-gradient-to-b from-primary/10 to-background py-6 md:py-8">
				<div className="container mx-auto px-4 text-center">
					<h1 className="text-4xl md:text-6xl text-foreground mb-4">
						Catering &amp; Special Events
					</h1>
					<p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
						Bring the authentic flavors of Thailand to your special occasions
						with our professional catering services
					</p>
				</div>
			</section>

			{/* Hero Image Section */}
			<section className="py-4 px-4">
				<div className="container mx-auto">
					<div className="relative h-80 md:h-96 lg:h-[500px] w-full overflow-hidden rounded-lg">
						<Image
							src="/images/catering/catering-spread.JPG"
							alt="Beautiful catering spread showcasing our authentic Thai cuisine for special events and celebrations"
							fill
							className="object-cover object-center"
							sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
							priority
						/>
					</div>
				</div>
			</section>

			{/* Services Overview */}
			<section className="py-8 px-4 md:px-6 lg:px-8 bg-muted/50">
				<div className="mx-auto max-w-6xl">
					<div className="text-center mb-12">
						<h2 className="text-center mb-6 text-3xl text-accent sm:text-4xl lg:text-5xl">
							Our Catering Services
						</h2>
						<p className="text-lg text-muted-foreground text-balance">
							From intimate gatherings to large corporate events, we create
							memorable dining experiences
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						<Card className="group hover:shadow-lg transition-shadow duration-200 bg-white">
							<CardContent className="p-6 text-center">
								<div className="mb-4 flex justify-center">
									<div className="p-3 rounded-full bg-primary/20">
										<Users className="h-8 w-8 text-accent" />
									</div>
								</div>
								<h3 className="text-xl font-medium mb-3 text-accent">
									Corporate Events
								</h3>
								<p className="text-muted-foreground mb-4">
									Professional catering for business meetings, conferences, and
									corporate gatherings
								</p>
								<ul className="text-sm text-muted-foreground space-y-1">
									<li>• Business lunches and dinners</li>
									<li>• Conference catering</li>
									<li>• Team building events</li>
									<li>• Client entertainment</li>
								</ul>
							</CardContent>
						</Card>

						<Card className="group hover:shadow-lg transition-shadow duration-200 bg-white">
							<CardContent className="p-6 text-center">
								<div className="mb-4 flex justify-center">
									<div className="p-3 rounded-full bg-primary/20">
										<Calendar className="h-8 w-8 text-accent" />
									</div>
								</div>
								<h3 className="text-xl font-medium mb-3 text-accent">
									Private Parties
								</h3>
								<p className="text-muted-foreground mb-4">
									Birthday celebrations, anniversaries, and intimate gatherings
									with authentic Thai flavors
								</p>
								<ul className="text-sm text-muted-foreground space-y-1">
									<li>• Birthday celebrations</li>
									<li>• Anniversary dinners</li>
									<li>• Family reunions</li>
									<li>• Holiday parties</li>
								</ul>
							</CardContent>
						</Card>

						<Card className="group hover:shadow-lg transition-shadow duration-200 bg-white">
							<CardContent className="p-6 text-center">
								<div className="mb-4 flex justify-center">
									<div className="p-3 rounded-full bg-primary/20">
										<Utensils className="h-8 w-8 text-accent" />
									</div>
								</div>
								<h3 className="text-xl font-medium mb-3 text-accent">
									Special Occasions
								</h3>
								<p className="text-muted-foreground mb-4">
									Weddings, graduations, and milestone celebrations with
									customizable Thai menus
								</p>
								<ul className="text-sm text-muted-foreground space-y-1">
									<li>• Wedding receptions</li>
									<li>• Graduation parties</li>
									<li>• Milestone celebrations</li>
									<li>• Cultural events</li>
								</ul>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* Tray Sizes & Planning Info */}
			<section className="py-12 px-4 md:px-6 lg:px-8 border-y border-border/60">
				<div className="mx-auto max-w-6xl">
					<div className="text-center mb-10">
						<h2 className="text-3xl text-accent sm:text-4xl lg:text-5xl mb-3">
							Trays &amp; Ordering Details
						</h2>
						<p className="text-muted-foreground text-lg text-balance">
							Flexible party-tray sizing tailored to your guest count and
							dietary preferences
						</p>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						<Card className="bg-white border-border">
							<CardContent className="p-6 text-center space-y-2">
								<div className="mx-auto w-fit p-3 rounded-full bg-primary/20">
									<Package className="h-6 w-6 text-accent" />
								</div>
								<h3 className="text-lg font-medium text-accent">
									Half &amp; Full Trays
								</h3>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Half trays comfortably serve 8–10 guests; full trays serve
									16–20 guests for noodles, curries, fried rice, and appetizers.
								</p>
							</CardContent>
						</Card>
						<Card className="bg-white border-border">
							<CardContent className="p-6 text-center space-y-2">
								<div className="mx-auto w-fit p-3 rounded-full bg-primary/20">
									<Sparkles className="h-6 w-6 text-accent" />
								</div>
								<h3 className="text-lg font-medium text-accent">
									Dietary &amp; Spice Customization
								</h3>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Vegetarian, vegan-friendly, and adjustable spice levels (mild
									to Thai hot) so every guest at your table can enjoy.
								</p>
							</CardContent>
						</Card>
						<Card className="bg-white border-border">
							<CardContent className="p-6 text-center space-y-2">
								<div className="mx-auto w-fit p-3 rounded-full bg-primary/20">
									<Clock className="h-6 w-6 text-accent" />
								</div>
								<h3 className="text-lg font-medium text-accent">
									Advance Notice
								</h3>
								<p className="text-sm text-muted-foreground leading-relaxed">
									24–48 hours advance notice is recommended for party trays and
									custom event menus. Pickup or local coordination available.
								</p>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* Benefits Section */}
			<section className="py-16 px-4 md:px-6 lg:px-8">
				<div className="mx-auto max-w-6xl">
					<div className="text-center mb-12">
						<h2 className="text-center mb-6 text-3xl text-accent sm:text-4xl lg:text-5xl">
							Why Choose Our Catering?
						</h2>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
						<div className="text-center">
							<div className="mb-4 flex justify-center">
								<div className="p-3 rounded-full bg-primary/20">
									<CheckCircle className="h-8 w-8 text-accent" />
								</div>
							</div>
							<h3 className="text-lg font-medium mb-3 text-accent">
								Authentic Thai Cuisine
							</h3>
							<p className="text-muted-foreground text-sm leading-relaxed">
								Traditional recipes and fresh ingredients ensure every dish
								delivers the authentic flavors of Thailand
							</p>
						</div>

						<div className="text-center">
							<div className="mb-4 flex justify-center">
								<div className="p-3 rounded-full bg-primary/20">
									<CheckCircle className="h-8 w-8 text-accent" />
								</div>
							</div>
							<h3 className="text-lg font-medium mb-3 text-accent">
								Customizable Menus
							</h3>
							<p className="text-muted-foreground text-sm leading-relaxed">
								We work with you to create the perfect menu for your event,
								accommodating dietary restrictions and preferences
							</p>
						</div>

						<div className="text-center">
							<div className="mb-4 flex justify-center">
								<div className="p-3 rounded-full bg-primary/20">
									<CheckCircle className="h-8 w-8 text-accent" />
								</div>
							</div>
							<h3 className="text-lg font-medium mb-3 text-accent">
								Professional Service
							</h3>
							<p className="text-muted-foreground text-sm leading-relaxed">
								Our experienced team ensures seamless service from planning to
								execution, making your event stress-free
							</p>
						</div>

						<div className="text-center">
							<div className="mb-4 flex justify-center">
								<div className="p-3 rounded-full bg-primary/20">
									<CheckCircle className="h-8 w-8 text-accent" />
								</div>
							</div>
							<h3 className="text-lg font-medium mb-3 text-accent">
								Fresh &amp; Quality Ingredients
							</h3>
							<p className="text-muted-foreground text-sm leading-relaxed">
								We use only the freshest ingredients and traditional cooking
								methods to deliver exceptional quality
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Gallery Section */}
			<CateringGallery />

			{/* Call to Action & Inquiry Planner */}
			<section className="py-16 px-4 md:px-6 lg:px-8 bg-gradient-to-b from-background to-primary/10">
				<div className="mx-auto max-w-4xl text-center space-y-10">
					<div>
						<h2 className="text-center mb-4 text-3xl text-accent sm:text-4xl lg:text-5xl">
							Ready to Plan Your Event?
						</h2>
						<p className="text-lg text-muted-foreground text-balance mb-6">
							Call us directly or prepare your event summary below for a fast
							custom quote.
						</p>
						<Button
							variant="default"
							asChild
							size="lg"
							className="text-lg font-bold px-8 py-3"
						>
							<a href={PHONE_HREF}>
								<Phone className="h-5 w-5" />
								<span>Call {PHONE_DISPLAY}</span>
							</a>
						</Button>
					</div>

					<CateringInquiryForm />
				</div>
			</section>
		</div>
	);
}
