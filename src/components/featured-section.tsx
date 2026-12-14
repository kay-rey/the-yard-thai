import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Utensils } from "lucide-react";

const FEATURED_DISHES = [
	{
		src: "/images/featured-images/green-curry.jpg",
		title: "Green Curry",
		description: "Aromatic coconut curry with fresh herbs and vegetables",
	},
	{
		src: "/images/featured-images/padthai.jpg",
		title: "Pad Thai",
		description: "Classic stir-fried noodles with tamarind and peanuts",
	},
	{
		src: "/images/featured-images/mango-and-sticky-rice.jpg",
		title: "Mango Sticky Rice",
		description: "Sweet coconut rice with fresh mango slices",
	},
	{
		src: "/images/featured-images/tom-yum-soup.jpg",
		title: "Tom Yum Soup",
		description: "Spicy and sour soup with fresh herbs and shrimp",
	},
] as const;

export default function FeaturedSection() {
	return (
		<section className="pt-8 pb-16 px-4 bg-muted/50">
			<div className="max-w-6xl mx-auto">
				<div className="text-center mb-8">
					<h2 className="text-4xl md:text-5xl lg:text-6xl text-accent mb-3 text-balance scroll-animate slide-in-up delay-100">
						Featured Dishes
					</h2>
					<div
						aria-hidden="true"
						className="mx-auto mb-4 h-0.5 w-16 rounded-full bg-gradient-to-r from-primary/30 via-primary to-primary/30 scroll-animate slide-in-up delay-100"
					/>
					<p className="text-lg text-muted-foreground text-balance scroll-animate slide-in-up delay-200">
						Discover our most popular authentic Thai creations
					</p>
				</div>

				<div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
					{FEATURED_DISHES.map((dish) => (
						<Link
							key={dish.title}
							href="/menu"
							className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 scroll-animate scale-in delay-200"
						>
							<Card className="h-full p-0 overflow-hidden bg-white border border-border transition-all duration-300 group-hover:shadow-lg group-hover:border-primary/60 group-hover:-translate-y-1">
								<div className="relative h-48 w-full overflow-hidden">
									<Image
										src={dish.src}
										alt={dish.title}
										fill
										sizes="(max-width: 1024px) 50vw, 25vw"
										className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
									/>
								</div>
								<CardContent className="p-4 flex flex-col justify-between">
									<div>
										<h3 className="text-lg mb-1.5 group-hover:text-accent transition-colors">
											{dish.title}
										</h3>
										<p className="text-sm text-muted-foreground">
											{dish.description}
										</p>
									</div>
									<span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
										<span>See on menu</span>
										<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
									</span>
								</CardContent>
							</Card>
						</Link>
					))}
				</div>

				<div className="text-center mt-12 scroll-animate slide-in-up delay-200">
					<Button
						variant="default"
						size="lg"
						asChild
						className="w-full md:w-auto text-lg font-bold inline-flex items-center space-x-2"
					>
						<Link href="/menu" className="flex items-center space-x-2">
							<Utensils className="h-5 w-5" />
							<span>View Full Menu</span>
						</Link>
					</Button>
				</div>
			</div>
		</section>
	);
}
