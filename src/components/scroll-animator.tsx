"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollAnimator() {
	const pathname = usePathname();

	useEffect(() => {
		const root = document.documentElement;
		const animatedElements = Array.from(
			document.querySelectorAll<HTMLElement>(".scroll-animate")
		);

		if (animatedElements.length === 0) return;

		const prefersReducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;

		if (prefersReducedMotion || !("IntersectionObserver" in window)) {
			root.classList.remove("scroll-anim-ready");
			animatedElements.forEach((el) => el.classList.add("in-view"));
			return;
		}

		root.classList.add("scroll-anim-ready");

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.classList.add("in-view");
						observer.unobserve(entry.target);
					}
				}
			},
			{
				threshold: 0.15,
				rootMargin: "0px 0px -40px 0px",
			}
		);

		for (const el of animatedElements) {
			if (!el.classList.contains("in-view")) {
				observer.observe(el);
			}
		}

		return () => observer.disconnect();
	}, [pathname]);

	return null;
}
