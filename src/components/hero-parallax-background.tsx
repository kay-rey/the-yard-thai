"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function HeroParallaxBackground() {
	const wrapperRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = wrapperRef.current;
		if (!el) return;

		const prefersReducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;
		if (prefersReducedMotion) return;

		let rafId = 0;

		const updateParallax = () => {
			rafId = 0;
			const maxDistance = el.parentElement?.offsetHeight ?? window.innerHeight;
			const offset = Math.min(Math.max(window.scrollY, 0), maxDistance) * 0.28;
			el.style.setProperty("--hero-parallax-y", `${offset.toFixed(1)}px`);
		};

		const onScroll = () => {
			if (!rafId) {
				rafId = window.requestAnimationFrame(updateParallax);
			}
		};

		updateParallax();
		window.addEventListener("scroll", onScroll, { passive: true });

		return () => {
			window.removeEventListener("scroll", onScroll);
			if (rafId) window.cancelAnimationFrame(rafId);
		};
	}, []);

	return (
		<div className="absolute inset-0 overflow-hidden" aria-hidden="true">
			{/* GPU-composited scroll parallax layer */}
			<div
				ref={wrapperRef}
				className="absolute -inset-y-14 inset-x-0 will-change-transform translate-y-[var(--hero-parallax-y,0px)]"
			>
				<div className="relative h-full w-full animate-hero-ken-burns">
					<Image
						src="/images/logo/hero.jpg"
						alt="Delicious Thai cuisine with colorful dishes including pad thai, curry, and fresh vegetables"
						fill
						className="object-cover"
						priority
						sizes="100vw"
					/>
				</div>
			</div>

			{/* Light contrast gradient + subtle warm golden sheen */}
			<div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/40" />
			<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(241,162,68,0.12)_0%,transparent_70%)]" />
		</div>
	);
}
