import { MapPin, ArrowRight } from "lucide-react";
import { ADDRESS, GOOGLE_MAPS_URL } from "@/lib/restaurant-info";

export default function TopAddressBar() {
	return (
		<div className="bg-foreground text-background border-b border-background/15">
			<div className="container mx-auto px-4 py-1.5 flex items-center justify-center text-xs sm:text-sm">
				<a
					href={GOOGLE_MAPS_URL}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-1.5 text-background/95 hover:text-primary transition-colors font-medium"
				>
					<MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
					<span>{ADDRESS.full}</span>
					<span className="hidden sm:inline-flex items-center gap-1 text-primary font-semibold ml-1">
						<span>· Get Directions</span>
						<ArrowRight className="h-3 w-3" />
					</span>
				</a>
			</div>
		</div>
	);
}
