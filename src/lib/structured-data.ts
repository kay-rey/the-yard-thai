import {
	ADDRESS,
	PHONE_DISPLAY,
	RESTAURANT_NAME,
	SITE_URL,
	SOCIAL_LINKS,
	STORE_HOURS_SCHEDULE,
	TOAST_ORDER_URL,
} from "@/lib/restaurant-info";

export function generateRestaurantStructuredData() {
	const openingHoursSpecification = STORE_HOURS_SCHEDULE.flatMap((day) =>
		day.periods.map((period) => ({
			"@type": "OpeningHoursSpecification",
			dayOfWeek: day.dayOfWeek,
			opens: period.open,
			closes: period.close,
		}))
	);

	return {
		"@context": "https://schema.org",
		"@type": ["Restaurant", "LocalBusiness"],
		name: RESTAURANT_NAME,
		description:
			"Experience authentic Thai flavors with a modern twist at The Yard Thai Cuisine, a women-owned and operated restaurant in Agoura Hills, CA. Fresh ingredients, traditional recipes, and exceptional taste.",
		url: SITE_URL,
		telephone: PHONE_DISPLAY,
		address: {
			"@type": "PostalAddress",
			streetAddress: ADDRESS.street,
			addressLocality: ADDRESS.city,
			addressRegion: ADDRESS.state,
			postalCode: ADDRESS.zip,
			addressCountry: "US",
		},
		geo: {
			"@type": "GeoCoordinates",
			latitude: ADDRESS.latitude,
			longitude: ADDRESS.longitude,
		},
		openingHoursSpecification,
		servesCuisine: ["Thai", "Asian"],
		priceRange: "$$",
		acceptsReservations: true,
		hasMenu: `${SITE_URL}/menu`,
		paymentAccepted: ["Cash", "Credit Card"],
		amenityFeature: [
			{
				"@type": "LocationFeatureSpecification",
				name: "Outdoor Seating",
				value: true,
			},
			{
				"@type": "LocationFeatureSpecification",
				name: "Takeout",
				value: true,
			},
			{
				"@type": "LocationFeatureSpecification",
				name: "Delivery",
				value: true,
			},
			{
				"@type": "LocationFeatureSpecification",
				name: "Women-Owned Business",
				value: true,
			},
		],
		potentialAction: {
			"@type": "OrderAction",
			target: {
				"@type": "EntryPoint",
				urlTemplate: TOAST_ORDER_URL,
				inLanguage: "en-US",
				actionPlatform: [
					"http://schema.org/DesktopWebPlatform",
					"http://schema.org/MobileWebPlatform",
				],
			},
			deliveryMethod: [
				"http://purl.org/goodrelations/v1#DeliveryModeOwnFleet",
				"http://purl.org/goodrelations/v1#DeliveryModePickUp",
			],
		},
		image: [
			`${SITE_URL}/images/logo/FullLogo.png`,
			`${SITE_URL}/images/logo/hero.jpg`,
		],
		logo: `${SITE_URL}/images/logo/FullLogo.png`,
		sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.yelp],
	};
}

export function generateBreadcrumbStructuredData(pathname: string) {
	const breadcrumbs = [
		{
			"@type": "ListItem",
			position: 1,
			name: "Home",
			item: SITE_URL,
		},
	];

	if (pathname === "/menu") {
		breadcrumbs.push({
			"@type": "ListItem",
			position: 2,
			name: "Menu",
			item: `${SITE_URL}/menu`,
		});
	} else if (pathname === "/catering") {
		breadcrumbs.push({
			"@type": "ListItem",
			position: 2,
			name: "Catering",
			item: `${SITE_URL}/catering`,
		});
	}

	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: breadcrumbs,
	};
}
