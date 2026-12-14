"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import StoreStatusBadge from "@/components/store-status-badge";
import {
	PHONE_DISPLAY,
	PHONE_HREF,
	TOAST_ORDER_URL,
} from "@/lib/restaurant-info";

const NAV_LINKS = [
	{ href: "/", label: "Home" },
	{ href: "/menu", label: "Menu" },
	{ href: "/catering", label: "Catering" },
] as const;

export default function Navbar() {
	const [isOpen, setIsOpen] = useState(false);
	const pathname = usePathname();
	const menuRef = useRef<HTMLDivElement>(null);

	const handleClickOutside = useCallback((event: MouseEvent | TouchEvent) => {
		if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
			setIsOpen(false);
		}
	}, []);

	useEffect(() => {
		if (!isOpen) return;

		document.addEventListener("mousedown", handleClickOutside);
		document.addEventListener("touchstart", handleClickOutside);

		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
			document.removeEventListener("touchstart", handleClickOutside);
		};
	}, [isOpen, handleClickOutside]);

	const handleLinkClick = () => {
		setIsOpen(false);
	};

	return (
		<Collapsible
			ref={menuRef}
			open={isOpen}
			onOpenChange={setIsOpen}
			className="sticky top-0 z-50 w-full border-b bg-background"
		>
			{/* Main navbar content */}
			<div className="flex h-16 items-center justify-between px-4 md:px-6">
				{/* Logo and Status */}
				<div className="flex items-center space-x-2 md:space-x-4">
					<Link
						href="/"
						className="flex items-center space-x-3"
						onClick={handleLinkClick}
					>
						<Image
							src="/images/logo/FullLogo.webp"
							alt="The Yard Thai Logo"
							width={120}
							height={40}
							className="h-14 w-auto"
							priority
						/>
					</Link>

					<StoreStatusBadge variant="light" />
				</div>

				{/* Desktop Navigation */}
				<nav
					aria-label="Primary navigation"
					className="hidden md:flex items-center space-x-6"
				>
					{NAV_LINKS.map((link) => {
						const isActive = pathname === link.href;
						return (
							<Button
								key={link.href}
								variant="link"
								asChild
								className={`text-lg font-bold ${
									isActive
										? "text-accent underline"
										: "text-foreground hover:text-accent"
								}`}
							>
								<Link
									href={link.href}
									aria-current={isActive ? "page" : undefined}
								>
									{link.label}
								</Link>
							</Button>
						);
					})}
					<Button
						variant="outline"
						asChild
						className="text-base font-bold flex items-center space-x-2"
					>
						<a href={PHONE_HREF}>
							<Phone className="h-4 w-4" />
							<span>Call {PHONE_DISPLAY}</span>
						</a>
					</Button>
					<Button
						variant="default"
						asChild
						className="text-lg font-bold animate-subtle-shake"
					>
						<a href={TOAST_ORDER_URL} target="_blank" rel="noopener noreferrer">
							Order Online
						</a>
					</Button>
				</nav>

				{/* Mobile buttons */}
				<div className="flex items-center space-x-2 md:hidden">
					<Button
						variant="outline"
						asChild
						className="text-sm font-bold flex items-center space-x-1"
					>
						<a href={PHONE_HREF} aria-label={`Call ${PHONE_DISPLAY}`}>
							<Phone className="h-4 w-4" />
							<span>Call</span>
						</a>
					</Button>
					<Button
						variant="default"
						asChild
						className="text-sm sm:text-base font-bold animate-subtle-shake"
					>
						<a href={TOAST_ORDER_URL} target="_blank" rel="noopener noreferrer">
							Order Online
						</a>
					</Button>
					<CollapsibleTrigger asChild>
						<Button
							variant="ghost"
							size="lg"
							aria-label="Toggle menu"
							className="h-11 w-11 hover:bg-primary/20"
						>
							<Menu className="h-6 w-6" />
						</Button>
					</CollapsibleTrigger>
				</div>
			</div>

			{/* Mobile Navigation Content */}
			<CollapsibleContent className="md:hidden absolute top-full left-0 right-0 bg-background border-b shadow-lg">
				<nav
					aria-label="Mobile navigation"
					className="px-4 py-4 space-y-2"
				>
					{NAV_LINKS.map((link) => {
						const isActive = pathname === link.href;
						return (
							<Button
								key={link.href}
								variant="link"
								asChild
								className={`w-full justify-start text-lg font-bold ${
									isActive
										? "text-accent underline"
										: "text-foreground hover:text-accent"
								}`}
								onClick={handleLinkClick}
							>
								<Link
									href={link.href}
									aria-current={isActive ? "page" : undefined}
								>
									{link.label}
								</Link>
							</Button>
						);
					})}
					<Button
						variant="outline"
						asChild
						className="w-full justify-start text-lg font-bold flex items-center space-x-2"
						onClick={handleLinkClick}
					>
						<a href={PHONE_HREF}>
							<Phone className="h-4 w-4" />
							<span>Call {PHONE_DISPLAY}</span>
						</a>
					</Button>
					<Button
						variant="default"
						asChild
						className="w-full justify-start text-lg font-bold"
						onClick={handleLinkClick}
					>
						<a href={TOAST_ORDER_URL} target="_blank" rel="noopener noreferrer">
							Order Online
						</a>
					</Button>
				</nav>
			</CollapsibleContent>
		</Collapsible>
	);
}
