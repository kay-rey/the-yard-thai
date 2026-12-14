export const SITE_URL = "https://theyardthai.com";
export const RESTAURANT_NAME = "The Yard Thai Cuisine";
export const TAGLINE = "A Taste of Tradition";
export const PHONE_DISPLAY = "(818) 532-7272";
export const PHONE_HREF = "tel:+18185327272";

export const ADDRESS = {
	street: "5889 Kanan Rd",
	city: "Agoura Hills",
	state: "CA",
	zip: "91301",
	full: "5889 Kanan Rd, Agoura Hills, CA 91301",
	latitude: "34.1361",
	longitude: "-118.7745",
} as const;

export const GOOGLE_MAPS_URL =
	"https://www.google.com/maps/search/?api=1&query=The+Yard+Thai+Cuisine+5889+Kanan+Rd+Agoura+Hills+CA+91301";
export const APPLE_MAPS_URL =
	"https://maps.apple.com/?q=The+Yard+Thai+Cuisine&address=5889+Kanan+Rd,Agoura+Hills,CA,91301";
export const TOAST_ORDER_URL =
	"https://www.toasttab.com/local/order/the-yard-thai-cuisine-5889-kanan-rd";

export const SOCIAL_LINKS = {
	instagram: "https://www.instagram.com/theyardthaicuisine/",
	yelp: "https://www.yelp.com/biz/the-yard-thai-cuisine-agoura-hills",
} as const;

export interface HoursPeriod {
	open: string; // HH:MM (24-hour)
	close: string; // HH:MM (24-hour)
}

export interface DaySchedule {
	dayIndex: number; // 0 = Sunday .. 6 = Saturday
	dayOfWeek:
		| "Sunday"
		| "Monday"
		| "Tuesday"
		| "Wednesday"
		| "Thursday"
		| "Friday"
		| "Saturday";
	shortDay: "Sun" | "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat";
	periods: HoursPeriod[];
}

export const STORE_HOURS_SCHEDULE: DaySchedule[] = [
	{
		dayIndex: 0,
		dayOfWeek: "Sunday",
		shortDay: "Sun",
		periods: [
			{ open: "11:30", close: "14:30" },
			{ open: "16:00", close: "20:15" },
		],
	},
	{
		dayIndex: 1,
		dayOfWeek: "Monday",
		shortDay: "Mon",
		periods: [
			{ open: "11:00", close: "14:30" },
			{ open: "16:00", close: "20:15" },
		],
	},
	{
		dayIndex: 2,
		dayOfWeek: "Tuesday",
		shortDay: "Tue",
		periods: [
			{ open: "11:00", close: "14:30" },
			{ open: "16:00", close: "20:15" },
		],
	},
	{
		dayIndex: 3,
		dayOfWeek: "Wednesday",
		shortDay: "Wed",
		periods: [
			{ open: "11:00", close: "14:30" },
			{ open: "16:00", close: "20:15" },
		],
	},
	{
		dayIndex: 4,
		dayOfWeek: "Thursday",
		shortDay: "Thu",
		periods: [
			{ open: "11:00", close: "14:30" },
			{ open: "16:00", close: "20:15" },
		],
	},
	{
		dayIndex: 5,
		dayOfWeek: "Friday",
		shortDay: "Fri",
		periods: [
			{ open: "11:00", close: "14:30" },
			{ open: "16:00", close: "20:30" },
		],
	},
	{
		dayIndex: 6,
		dayOfWeek: "Saturday",
		shortDay: "Sat",
		periods: [
			{ open: "11:00", close: "14:30" },
			{ open: "16:00", close: "20:30" },
		],
	},
];

export const HOURS_DISPLAY = [
	{
		days: "Mon – Thu",
		hours: "11:00 AM – 2:30 PM, 4:00 PM – 8:15 PM",
	},
	{
		days: "Fri – Sat",
		hours: "11:00 AM – 2:30 PM, 4:00 PM – 8:30 PM",
	},
	{
		days: "Sunday",
		hours: "11:30 AM – 2:30 PM, 4:00 PM – 8:15 PM",
	},
] as const;
