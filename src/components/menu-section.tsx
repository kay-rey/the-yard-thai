"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { type MenuItem } from "@/lib/menu-data";
import { categories } from "@/data/categories";
import { MenuItemCard } from "@/components/menu-item-card";
import { urlFor } from "@/sanity/lib/image";
import { formatPrice } from "@/lib/price-format";
import { TOAST_ORDER_URL } from "@/lib/restaurant-info";

interface MenuSectionProps {
	menuItems: MenuItem[];
}

type DietaryFilter = "popular" | "vegetarian" | "spicy" | "glutenFree";

export default function MenuSection({ menuItems }: MenuSectionProps) {
	const [selectedCategory, setSelectedCategory] = useState("all");
	const [searchQuery, setSearchQuery] = useState("");
	const [dietaryFilters, setDietaryFilters] = useState<
		Record<DietaryFilter, boolean>
	>({
		popular: false,
		vegetarian: false,
		spicy: false,
		glutenFree: false,
	});
	const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(
		null
	);

	const hasGlutenFreeItems = useMemo(
		() => menuItems.some((item) => item.glutenFree),
		[menuItems]
	);

	const toggleDietaryFilter = (key: DietaryFilter) => {
		setDietaryFilters((prev) => ({ ...prev, [key]: !prev[key] }));
	};

	const resetFilters = () => {
		setSelectedCategory("all");
		setSearchQuery("");
		setDietaryFilters({
			popular: false,
			vegetarian: false,
			spicy: false,
			glutenFree: false,
		});
	};

	const hasActiveFilters =
		selectedCategory !== "all" ||
		searchQuery.trim().length > 0 ||
		Object.values(dietaryFilters).some(Boolean);

	const filteredItems = useMemo(() => {
		const q = searchQuery.trim().toLowerCase();
		return menuItems.filter((item) => {
			if (selectedCategory !== "all" && item.category !== selectedCategory) {
				return false;
			}
			if (dietaryFilters.popular && !item.popular) return false;
			if (dietaryFilters.vegetarian && !item.vegetarian) return false;
			if (dietaryFilters.spicy && !item.spicy) return false;
			if (dietaryFilters.glutenFree && !item.glutenFree) return false;
			if (q) {
				const haystack = `${item.name} ${item.description ?? ""}`.toLowerCase();
				if (!haystack.includes(q)) return false;
			}
			return true;
		});
	}, [selectedCategory, searchQuery, dietaryFilters, menuItems]);

	const groupedMenuItems = useMemo(() => {
		const grouped: { [key: string]: MenuItem[] } = {};
		for (const item of filteredItems) {
			if (!grouped[item.category]) {
				grouped[item.category] = [];
			}
			grouped[item.category].push(item);
		}
		return grouped;
	}, [filteredItems]);

	const categoriesToRender =
		selectedCategory === "all"
			? categories
			: categories.filter((c) => c.id === selectedCategory);

	const dietaryChips: { key: DietaryFilter; label: string }[] = [
		{ key: "popular", label: "⭐ Popular" },
		{ key: "vegetarian", label: "🌱 Vegetarian" },
		{ key: "spicy", label: "🌶️ Spicy" },
		...(hasGlutenFreeItems
			? [{ key: "glutenFree" as const, label: "Gluten-Free" }]
			: []),
	];

	return (
		<section className="pb-8">
			<div className="container mx-auto px-4">
				{/* Search & Dietary Filters */}
				<div className="max-w-3xl mx-auto mb-6 space-y-3">
					<div className="relative">
						<Search
							aria-hidden="true"
							className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
						/>
						<input
							type="search"
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							placeholder="Search dishes (e.g., Pad Thai, curry, tofu, mango)..."
							aria-label="Search menu dishes"
							className="w-full rounded-full border-2 border-primary/30 bg-white pl-10 pr-10 py-2.5 text-sm sm:text-base text-foreground placeholder:text-muted-foreground/75 focus-visible:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-ring"
						/>
						{searchQuery && (
							<button
								type="button"
								onClick={() => setSearchQuery("")}
								aria-label="Clear search"
								className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted"
							>
								<X className="h-4 w-4" />
							</button>
						)}
					</div>

					<div className="flex flex-wrap items-center justify-center gap-2">
						{dietaryChips.map((chip) => {
							const active = dietaryFilters[chip.key];
							return (
								<Button
									key={chip.key}
									type="button"
									size="sm"
									variant={active ? "default" : "outline"}
									onClick={() => toggleDietaryFilter(chip.key)}
									aria-pressed={active}
									className={`rounded-full font-semibold ${
										active
											? "bg-accent text-accent-foreground hover:bg-accent/90"
											: "bg-white border-border text-foreground hover:bg-primary/15"
									}`}
								>
									{chip.label}
								</Button>
							);
						})}
						{hasActiveFilters && (
							<Button
								type="button"
								size="sm"
								variant="ghost"
								onClick={resetFilters}
								className="rounded-full text-accent font-semibold"
							>
								Reset Filters
							</Button>
						)}
					</div>
				</div>

				{/* Category Filter */}
				<div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-4">
					<Button
						variant={selectedCategory === "all" ? "default" : "outline"}
						onClick={() => setSelectedCategory("all")}
						className={`mb-1 transition-all duration-200 font-semibold ${
							selectedCategory === "all"
								? "bg-primary text-primary-foreground shadow-md"
								: "bg-white border-2 border-primary/25 text-foreground hover:border-primary hover:bg-primary/15 hover:text-foreground hover:shadow-sm"
						}`}
					>
						All Items
					</Button>
					{categories.map((category) => {
						const Icon = category.icon;
						const isSelected = selectedCategory === category.id;
						return (
							<Button
								key={category.id}
								variant={isSelected ? "default" : "outline"}
								onClick={() => setSelectedCategory(category.id)}
								className={`mb-1 transition-all duration-200 font-semibold ${
									isSelected
										? "bg-primary text-primary-foreground shadow-md"
										: "bg-white border-2 border-primary/25 text-foreground hover:border-primary hover:bg-primary/15 hover:text-foreground hover:shadow-sm"
								}`}
							>
								<Icon className="w-4 h-4 mr-1.5" />
								{category.name}
							</Button>
						);
					})}
				</div>

				{/* Menu Items */}
				{filteredItems.length === 0 ? (
					<div className="text-center py-16 space-y-4">
						<p className="text-xl font-semibold text-foreground">
							No dishes match your current filters
						</p>
						<p className="text-muted-foreground text-sm sm:text-base">
							Try clearing your search or selecting a different category.
						</p>
						<Button onClick={resetFilters} variant="default" className="font-bold">
							Show All Menu Items
						</Button>
					</div>
				) : (
					<div>
						{categoriesToRender.map((category, index) => {
							const categoryItems = groupedMenuItems[category.id];
							if (!categoryItems || categoryItems.length === 0) return null;

							return (
								<React.Fragment key={category.id}>
									<div
										className={`sticky top-16 z-40 bg-background py-2.5 -mx-4 px-4 border-b ${
											index > 0 ? "mt-8" : ""
										}`}
									>
										<div className="flex items-center gap-3">
											<category.icon className="w-6 h-6 text-accent" />
											<h2 className="text-2xl text-foreground">
												{category.name}
											</h2>
										</div>
									</div>
									<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
										{categoryItems.map((item) => (
											<MenuItemCard
												key={item._id}
												item={item}
												onClick={() => setSelectedMenuItem(item)}
											/>
										))}
									</div>
								</React.Fragment>
							);
						})}
					</div>
				)}

				{/* Order Online CTA */}
				<div className="text-center mt-16">
					<Card className="max-w-2xl mx-auto mb-12 bg-gradient-to-r from-primary/15 to-secondary/15 border-primary/30">
						<CardContent className="py-8">
							<h3 className="text-2xl font-bold text-foreground mb-4">
								Ready to Order?
							</h3>
							<p className="text-muted-foreground mb-6">
								Experience authentic Thai flavors delivered to your door
							</p>
							<Button size="lg" className="text-lg font-bold" asChild>
								<a
									href={TOAST_ORDER_URL}
									target="_blank"
									rel="noopener noreferrer"
								>
									Order Online Now
								</a>
							</Button>
						</CardContent>
					</Card>
				</div>
			</div>

			{/* Menu Item Modal */}
			<Dialog
				open={!!selectedMenuItem}
				onOpenChange={(isOpen) => {
					if (!isOpen) {
						setSelectedMenuItem(null);
					}
				}}
			>
				<DialogContent
					className={`transition-all duration-300 max-h-[90vh] overflow-y-auto bg-white ${
						selectedMenuItem?.image ? "max-w-5xl" : "max-w-md"
					}`}
				>
					{selectedMenuItem && (
						<>
							<DialogHeader>
								<DialogTitle className="text-3xl text-foreground pr-8">
									{selectedMenuItem.name}
								</DialogTitle>
								<DialogDescription className="sr-only">
									{selectedMenuItem.description ||
										`${selectedMenuItem.name} — ${formatPrice(selectedMenuItem.price)}`}
								</DialogDescription>
							</DialogHeader>

							<div
								className={
									selectedMenuItem.image
										? "flex flex-col lg:flex-row gap-8 pt-4"
										: "pt-4"
								}
							>
								{selectedMenuItem.image && (
									<div className="relative w-full lg:w-1/2 rounded-xl overflow-hidden aspect-[4/3] lg:aspect-square">
										<Image
											src={urlFor(selectedMenuItem.image)
												.width(1200)
												.height(900)
												.fit("crop")
												.auto("format")
												.quality(85)
												.url()}
											alt={selectedMenuItem.imageAlt || selectedMenuItem.name}
											fill
											unoptimized
											className="object-cover"
											sizes="(max-width: 1024px) 90vw, 50vw"
										/>
									</div>
								)}

								<div
									className={`flex flex-col space-y-6 ${
										selectedMenuItem.image ? "lg:w-1/2" : "w-full"
									}`}
								>
									<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
										<div className="text-3xl font-bold text-accent">
											{formatPrice(selectedMenuItem.price)}
										</div>
										<div className="flex flex-wrap gap-2">
											{selectedMenuItem.popular && (
												<Badge
													variant="secondary"
													className="bg-primary text-primary-foreground text-sm px-3 py-1"
												>
													Popular
												</Badge>
											)}
											{selectedMenuItem.spicy && (
												<Badge
													variant="destructive"
													className="text-sm px-3 py-1"
												>
													🌶️ Spicy
												</Badge>
											)}
											{selectedMenuItem.vegetarian && (
												<Badge
													variant="outline"
													className="border-emerald-700 text-emerald-800 text-sm px-3 py-1"
												>
													🌱 Vegetarian
												</Badge>
											)}
											{selectedMenuItem.glutenFree && (
												<Badge
													variant="outline"
													className="border-amber-700 text-amber-800 text-sm px-3 py-1"
												>
													Gluten-Free
												</Badge>
											)}
										</div>
									</div>

									<div>
										<h3 className="text-xl text-foreground mb-3">
											Description
										</h3>
										<p className="text-muted-foreground text-base leading-relaxed">
											{selectedMenuItem.description}
										</p>
									</div>

									<div className="pt-4 mt-auto">
										<Button
											size="lg"
											className="w-full text-lg font-bold"
											asChild
										>
											<a
												href={TOAST_ORDER_URL}
												target="_blank"
												rel="noopener noreferrer"
											>
												Order This Item
											</a>
										</Button>
									</div>
								</div>
							</div>
						</>
					)}
				</DialogContent>
			</Dialog>
		</section>
	);
}
