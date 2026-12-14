import { STORE_HOURS_SCHEDULE } from "@/lib/restaurant-info";

export type StoreStatusKey = "open" | "closing-soon" | "closed";

export interface StoreStatusMeta {
	status: StoreStatusKey;
	isOpen: boolean;
	text: string;
	circleColor: string;
	lightTextColor: string;
	darkTextColor: string;
}

export const STORE_STATUS_META: Record<StoreStatusKey, StoreStatusMeta> = {
	open: {
		status: "open",
		isOpen: true,
		text: "Open Now",
		circleColor: "bg-emerald-500",
		lightTextColor: "text-emerald-700",
		darkTextColor: "text-emerald-300",
	},
	"closing-soon": {
		status: "closing-soon",
		isOpen: true,
		text: "Closing Soon",
		circleColor: "bg-amber-500",
		lightTextColor: "text-amber-700",
		darkTextColor: "text-amber-300",
	},
	closed: {
		status: "closed",
		isOpen: false,
		text: "Closed",
		circleColor: "bg-red-500",
		lightTextColor: "text-red-700",
		darkTextColor: "text-red-300",
	},
};

function parseHHMMToMinutes(timeStr: string): number {
	const [hoursStr, minutesStr] = timeStr.split(":");
	return Number(hoursStr) * 60 + Number(minutesStr);
}

const pacificFormatter = new Intl.DateTimeFormat("en-US", {
	timeZone: "America/Los_Angeles",
	weekday: "short",
	hour: "2-digit",
	minute: "2-digit",
	hour12: false,
});

export function getStoreStatusKey(now: Date = new Date()): StoreStatusKey {
	const parts = pacificFormatter.formatToParts(now);
	const weekdayPart = parts.find((p) => p.type === "weekday")?.value;
	const hourPart = parts.find((p) => p.type === "hour")?.value;
	const minutePart = parts.find((p) => p.type === "minute")?.value;

	const schedule = STORE_HOURS_SCHEDULE.find((s) => s.shortDay === weekdayPart);
	if (!schedule || hourPart === undefined || minutePart === undefined) {
		return "closed";
	}

	const hour = Number(hourPart) === 24 ? 0 : Number(hourPart);
	const minute = Number(minutePart);
	const currentMinutes = hour * 60 + minute;

	let isOpen = false;
	let isClosingSoon = false;

	for (const period of schedule.periods) {
		const openMinutes = parseHHMMToMinutes(period.open);
		const closeMinutes = parseHHMMToMinutes(period.close);

		if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
			isOpen = true;
			if (currentMinutes >= closeMinutes - 15) {
				isClosingSoon = true;
			}
		}
	}

	if (isClosingSoon) return "closing-soon";
	if (isOpen) return "open";
	return "closed";
}

export function getStoreStatus(now: Date = new Date()): StoreStatusMeta {
	return STORE_STATUS_META[getStoreStatusKey(now)];
}
