import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Utensils } from "lucide-react";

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
				<div className="text-center mb-6">
					<h2 className="text-4xl md:text-5xl lg:text-6xl text-accent mb-4 text-balance scroll-animate slide-in-up delay-100">
						Featured Dishes
					</h2>
					<p className="text-lg text-muted-foreground text-balance scroll-animate slide-in-up delay-200">
						Discover our most popular authentic Thai creations
					</p>
				</div>

				<div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
					{FEATURED_DISHES.map((dish) => (
						<Card
							key={dish.title}
							className="group hover:shadow-lg transition-shadow duration-200 p-0 overflow-hidden bg-white scroll-animate scale-in delay-200"
						>
							<div className="relative h-48 w-full">
								<Image
									src={dish.src}
									alt={dish.title}
									fill
									sizes="(max-width: 1024px) 50vw, 25vw"
									className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
								/>
							</div>
							<CardContent className="p-4">
								<h3 className="text-lg mb-2">{dish.title}</h3>
								<p className="text-sm text-muted-foreground">
									{dish.description}
								</p>
							</CardContent>
						</Card>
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
