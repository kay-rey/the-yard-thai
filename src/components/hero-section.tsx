import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	ArrowRight,
	ChevronDown,
	Utensils,
	MapPin,
	Clock,
} from "lucide-react";
import HeroParallaxBackground from "@/components/hero-parallax-background";
import { TOAST_ORDER_URL } from "@/lib/restaurant-info";

export default function HeroSection() {
	return (
		<section className="relative h-[calc(100dvh-6rem)] min-h-[540px] w-full overflow-hidden">
			<HeroParallaxBackground />

			{/* Content */}
			<div className="relative z-10 flex h-full items-center justify-center pb-10">
				<div className="mx-auto max-w-6xl px-4 text-center">
					{/* Masked Curtain Reveal Heading */}
					<h1 className="mb-5 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.06] tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
						<span className="block overflow-hidden py-1">
							<span className="block animate-hero-reveal">The Yard</span>
						</span>
						<span className="block overflow-hidden py-1">
							<span className="block animate-hero-reveal [animation-delay:140ms] bg-gradient-to-r from-primary via-amber-300 to-orange-400 bg-clip-text text-transparent">
								Thai Cuisine
							</span>
						</span>
					</h1>

					{/* Drawing Warm-Gold Ornamental Hairline */}
					<div
						aria-hidden="true"
						className="mx-auto mb-5 flex items-center justify-center gap-3 max-w-xs"
					>
						<span className="h-px flex-1 origin-right bg-gradient-to-r from-transparent to-primary/90 animate-hero-line-draw [animation-delay:260ms]" />
						<span className="h-2 w-2 rotate-45 bg-primary animate-hero-soft-reveal [animation-delay:300ms]" />
						<span className="h-px flex-1 origin-left bg-gradient-to-l from-transparent to-primary/90 animate-hero-line-draw [animation-delay:260ms]" />
					</div>

					{/* Soft Atmospheric Reveal Subtitle */}
					<p className="mb-6 text-3xl sm:text-4xl font-parisienne text-white/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] animate-hero-soft-reveal [animation-delay:340ms]">
						A Taste of Tradition
					</p>

					{/* Restaurant Info Pills */}
					<div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 animate-hero-soft-reveal [animation-delay:460ms]">
						<div className="flex items-center gap-2 px-4 py-2 bg-black/40 backdrop-blur-sm rounded-full border border-white/25">
							<MapPin className="w-4 h-4 text-primary" />
							<span className="text-sm text-white">Agoura Hills, CA</span>
						</div>
						<div className="flex items-center gap-2 px-4 py-2 bg-black/40 backdrop-blur-sm rounded-full border border-white/25">
							<Clock className="w-4 h-4 text-primary" />
							<span className="text-sm text-white">Open Daily</span>
						</div>
						<div className="flex items-center gap-2 px-4 py-2 bg-black/40 backdrop-blur-sm rounded-full border border-white/25">
							<Utensils className="w-4 h-4 text-primary" />
							<span className="text-sm text-white">Dine In &amp; Takeout</span>
						</div>
					</div>

					{/* Call-to-Action Buttons */}
					<div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6 animate-hero-soft-reveal [animation-delay:600ms]">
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
							className="group px-6 py-3 text-base sm:px-8 sm:py-4 sm:text-lg lg:px-10 lg:py-6 lg:text-xl font-semibold bg-black/40 backdrop-blur-sm border border-white/40 text-white hover:bg-black/60 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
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

			{/* Subtle Bottom Scroll Cue */}
			<a
				href="#our-story"
				aria-label="Scroll to Our Story"
				className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-1 text-white/80 hover:text-primary transition-colors animate-hero-soft-reveal [animation-delay:780ms]"
			>
				<span className="text-[11px] uppercase tracking-[0.2em] font-semibold">
					Explore
				</span>
				<ChevronDown className="h-5 w-5 animate-float" />
			</a>
		</section>
	);
}
