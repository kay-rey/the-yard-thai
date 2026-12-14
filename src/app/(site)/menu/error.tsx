"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Phone, RefreshCw, ShoppingBag } from "lucide-react";
import {
	PHONE_DISPLAY,
	PHONE_HREF,
	TOAST_ORDER_URL,
} from "@/lib/restaurant-info";

export default function MenuError({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		// eslint-disable-next-line no-console
		console.error("Failed to load menu:", error);
	}, [error]);

	return (
		<div className="min-h-[60vh] bg-background flex items-center justify-center px-4 py-16">
			<div className="max-w-lg w-full text-center space-y-6">
				<p className="text-sm font-semibold uppercase tracking-widest text-accent">
					Menu Temporarily Unavailable
				</p>
				<h1 className="text-3xl md:text-4xl text-foreground">
					We couldn&apos;t load the menu right now
				</h1>
				<p className="text-muted-foreground leading-relaxed">
					Please try again in a moment, or view our full live ordering menu on
					Toast or call us directly to place an order.
				</p>
				<div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
					<Button onClick={reset} variant="default" size="lg" className="font-bold">
						<RefreshCw className="h-4 w-4" />
						<span>Try Again</span>
					</Button>
					<Button asChild variant="outline" size="lg" className="font-bold">
						<a href={TOAST_ORDER_URL} target="_blank" rel="noopener noreferrer">
							<ShoppingBag className="h-4 w-4" />
							<span>Order on Toast</span>
						</a>
					</Button>
					<Button asChild variant="outline" size="lg" className="font-bold">
						<a href={PHONE_HREF}>
							<Phone className="h-4 w-4" />
							<span>Call {PHONE_DISPLAY}</span>
						</a>
					</Button>
				</div>
			</div>
		</div>
	);
}
