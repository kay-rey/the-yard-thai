import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Utensils, ShoppingBag, Calendar } from "lucide-react";
import { RESTAURANT_NAME, TOAST_ORDER_URL } from "@/lib/restaurant-info";

export default function NotFound() {
	return (
		<div className="min-h-screen bg-background flex items-center justify-center px-4 py-16">
			<div className="max-w-lg w-full text-center space-y-6">
				<p className="text-sm font-semibold uppercase tracking-widest text-accent">
					404 — Page Not Found
				</p>
				<h1 className="text-4xl md:text-5xl text-foreground">
					Oops, this dish isn&apos;t on our menu
				</h1>
				<p className="text-muted-foreground text-base md:text-lg leading-relaxed">
					The page you&apos;re looking for may have moved or doesn&apos;t exist.
					Explore {RESTAURANT_NAME} below or jump straight to online ordering.
				</p>
				<div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center pt-2">
					<Button asChild size="lg" className="font-bold">
						<Link href="/menu">
							<Utensils className="h-4 w-4" />
							<span>View Menu</span>
						</Link>
					</Button>
					<Button asChild variant="outline" size="lg" className="font-bold">
						<a href={TOAST_ORDER_URL} target="_blank" rel="noopener noreferrer">
							<ShoppingBag className="h-4 w-4" />
							<span>Order Online</span>
						</a>
					</Button>
					<Button asChild variant="outline" size="lg" className="font-bold">
						<Link href="/catering">
							<Calendar className="h-4 w-4" />
							<span>Catering</span>
						</Link>
					</Button>
					<Button asChild variant="ghost" size="lg" className="font-bold">
						<Link href="/">
							<Home className="h-4 w-4" />
							<span>Back Home</span>
						</Link>
					</Button>
				</div>
			</div>
		</div>
	);
}
