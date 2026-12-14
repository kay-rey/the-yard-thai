import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Utensils, MapPin, Clock } from "lucide-react";
import { TOAST_ORDER_URL } from "@/lib/restaurant-info";

export default function HeroSection() {
	return (
		<section className="relative h-[calc(100dvh-4rem)] w-full overflow-hidden">
			{/* Background Image with Overlay */}
			<div className="absolute inset-0">
				<Image
					src="/images/logo/hero.jpg"
					alt="Delicious Thai cuisine with colorful dishes including pad thai, curry, and fresh vegetables"
					fill
					className="object-cover"
					priority
					sizes="100vw"
				/>
				{/* Gradient Overlay */}
				<div className="absolute inset-0 bg-gradient-to-br from-black/65 via-black/45 to-black/55" />
				{/* Decorative Pattern Overlay */}
				<div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(241,162,68,0.22)_1.5px,transparent_1.5px)] [background-size:32px_32px]" />
			</div>

			{/* Floating Decorative Elements */}
			<div
				aria-hidden="true"
				className="absolute inset-0 overflow-hidden pointer-events-none"
			>
				<div className="absolute top-20 left-10 w-4 h-4 bg-primary/20 rounded-full animate-float" />
				<div className="absolute top-32 right-16 w-3 h-3 bg-secondary/30 rounded-full animate-float [animation-delay:1s]" />
				<div className="absolute top-48 left-1/4 w-2 h-2 bg-accent/25 rounded-full animate-float [animation-delay:2s]" />
				<div className="absolute bottom-32 right-20 w-5 h-5 bg-primary/15 rounded-full animate-float [animation-delay:1.5s]" />
				<div className="absolute bottom-20 left-20 w-3 h-3 bg-secondary/20 rounded-full animate-float [animation-delay:0.5s]" />
			</div>

			{/* Content */}
			<div className="relative z-10 flex h-full items-center justify-center">
				<div className="mx-auto max-w-6xl px-4 text-center">
					<h1 className="mb-6 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-white leading-tight animate-fade-in-up">
						<span className="block">The Yard</span>
						<span className="block bg-gradient-to-r from-primary via-amber-300 to-orange-400 bg-clip-text text-transparent">
							Thai Cuisine
						</span>
					</h1>

					<p className="mb-4 text-3xl sm:text-4xl font-parisienne text-white/95 animate-fade-in-up [animation-delay:200ms]">
						A Taste of Tradition
					</p>

					{/* Restaurant Info Pills */}
					<div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 animate-fade-in-up [animation-delay:400ms]">
						<div className="flex items-center gap-2 px-4 py-2 bg-black/35 backdrop-blur-sm rounded-full border border-white/25">
							<MapPin className="w-4 h-4 text-primary" />
							<span className="text-sm text-white">Agoura Hills, CA</span>
						</div>
						<div className="flex items-center gap-2 px-4 py-2 bg-black/35 backdrop-blur-sm rounded-full border border-white/25">
							<Clock className="w-4 h-4 text-primary" />
							<span className="text-sm text-white">Open Daily</span>
						</div>
						<div className="flex items-center gap-2 px-4 py-2 bg-black/35 backdrop-blur-sm rounded-full border border-white/25">
							<Utensils className="w-4 h-4 text-primary" />
							<span className="text-sm text-white">Dine In &amp; Takeout</span>
						</div>
					</div>

					{/* Call-to-Action Buttons */}
					<div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6 animate-fade-in-up [animation-delay:600ms]">
						<Button
							size="lg"
							className="group px-6 py-3 text-base sm:px-8 sm:py-4 sm:text-lg lg:px-10 lg:py-6 lg:text-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
							asChild
						>
							<a
								href={TOAST_ORDER_URL}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-2"
							>
								Order Online
								<ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover:translate-x-1 transition-transform animate-wiggle" />
							</a>
						</Button>
						<Button
							size="lg"
							className="group px-6 py-3 text-base sm:px-8 sm:py-4 sm:text-lg lg:px-10 lg:py-6 lg:text-xl font-semibold bg-black/35 backdrop-blur-sm border border-white/40 text-white hover:bg-black/55 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
							asChild
						>
							<Link href="/menu" className="flex items-center gap-2">
								View Menu
								<Utensils className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform" />
							</Link>
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
}
