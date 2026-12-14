"use client";

import { useSyncExternalStore } from "react";
import { getStoreStatusKey, STORE_STATUS_META } from "@/lib/store-hours";

function subscribe(callback: () => void) {
	const interval = window.setInterval(callback, 60_000);
	return () => window.clearInterval(interval);
}

function getSnapshot() {
	return getStoreStatusKey();
}

function getServerSnapshot() {
	return null;
}

interface StoreStatusBadgeProps {
	variant?: "light" | "dark";
	showDot?: boolean;
	className?: string;
}

export default function StoreStatusBadge({
	variant = "light",
	showDot = true,
	className = "",
}: StoreStatusBadgeProps) {
	const statusKey = useSyncExternalStore(
		subscribe,
		getSnapshot,
		getServerSnapshot
	);

	if (!statusKey) {
		return (
			<span
				aria-hidden="true"
				className={`inline-flex items-center gap-1.5 text-xs md:text-sm font-medium opacity-0 select-none ${className}`}
			>
				{showDot && <span className="h-2.5 w-2.5 rounded-full bg-current" />}
				<span>Open Now</span>
			</span>
		);
	}

	const meta = STORE_STATUS_META[statusKey];
	const textColor =
		variant === "dark" ? meta.darkTextColor : meta.lightTextColor;

	return (
		<span
			className={`inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold ${textColor} ${className}`}
			aria-live="polite"
		>
			{showDot && (
				<span
					aria-hidden="true"
					className={`h-2.5 w-2.5 rounded-full shrink-0 ${meta.circleColor}`}
				/>
			)}
			<span>{meta.text}</span>
		</span>
	);
}
