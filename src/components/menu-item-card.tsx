import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { MenuItem } from "@/lib/menu-data";
import { urlFor } from "@/sanity/lib/image";
import { formatPrice } from "@/lib/price-format";

interface MenuItemCardProps {
	item: MenuItem;
	onClick: () => void;
}

export function MenuItemCard({ item, onClick }: MenuItemCardProps) {
	return (
		<button
			type="button"
			onClick={onClick}
			className="text-left w-full h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
		>
			<Card className="h-full hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-[1.02] overflow-hidden p-0 bg-white border border-border">
				{item.image && (
					<div className="relative h-48 w-full">
						<Image
							src={urlFor(item.image)
								.width(800)
								.height(600)
								.fit("crop")
								.auto("format")
								.quality(80)
								.url()}
							alt={item.imageAlt || item.name}
							fill
							unoptimized
							className="object-cover"
							sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
						/>
					</div>
				)}
				<CardHeader className="pb-3 px-6 pt-6">
					<div className="flex items-start justify-between gap-2">
						<CardTitle className="text-lg font-bold">{item.name}</CardTitle>
						<div className="flex flex-wrap justify-end flex-shrink-0 gap-1">
							{item.popular && (
								<Badge
									variant="secondary"
									className="bg-primary text-primary-foreground"
								>
									Popular
								</Badge>
							)}
							{item.spicy && <Badge variant="destructive">🌶️ Spicy</Badge>}
							{item.vegetarian && (
								<Badge
									variant="outline"
									className="border-emerald-700 text-emerald-800"
								>
									🌱 Veg
								</Badge>
							)}
							{item.glutenFree && (
								<Badge
									variant="outline"
									className="border-amber-700 text-amber-800"
								>
									GF
								</Badge>
							)}
						</div>
					</div>
					<div className="text-accent font-bold text-xl">
						{formatPrice(item.price)}
					</div>
				</CardHeader>
				<CardContent className="px-6 pb-6">
					<p className="text-muted-foreground text-sm leading-relaxed">
						{item.description}
					</p>
				</CardContent>
			</Card>
		</button>
	);
}
