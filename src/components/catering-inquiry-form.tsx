"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Copy, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/restaurant-info";

const EVENT_TYPES = [
	"Corporate Event / Office Lunch",
	"Private Party / Birthday",
	"Wedding / Reception",
	"Graduation / Family Gathering",
	"Other Special Event",
] as const;

export default function CateringInquiryForm() {
	const [name, setName] = useState("");
	const [contact, setContact] = useState("");
	const [eventDate, setEventDate] = useState("");
	const [guestCount, setGuestCount] = useState("");
	const [eventType, setEventType] = useState<string>(EVENT_TYPES[0]);
	const [notes, setNotes] = useState("");
	const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
	const [copied, setCopied] = useState(false);
	const [errorMsg, setErrorMsg] = useState<string | null>(null);

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!name.trim() || !contact.trim()) {
			setErrorMsg("Please enter your name and phone number or email.");
			return;
		}
		setErrorMsg(null);

		const lines = [
			`Catering Inquiry — The Yard Thai Cuisine`,
			`Name: ${name.trim()}`,
			`Contact: ${contact.trim()}`,
			`Event Type: ${eventType}`,
			eventDate ? `Event Date: ${eventDate}` : null,
			guestCount ? `Estimated Guests: ${guestCount}` : null,
			notes.trim() ? `Dish Preferences / Dietary Notes: ${notes.trim()}` : null,
		].filter(Boolean);

		setSubmittedSummary(lines.join("\n"));
		setCopied(false);
	};

	const handleCopy = async () => {
		if (!submittedSummary) return;
		try {
			await navigator.clipboard.writeText(submittedSummary);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 3000);
		} catch {
			// Clipboard API unavailable; summary stays visible for manual copy
		}
	};

	return (
		<Card className="bg-white border border-border shadow-sm text-left max-w-2xl mx-auto">
			<CardContent className="p-6 md:p-8 space-y-5">
				<div className="space-y-1 text-center">
					<h3 className="text-2xl text-accent">Plan Your Catering Inquiry</h3>
					<p className="text-sm text-muted-foreground">
						Organize your event details below to share when you call us at{" "}
						<a
							href={PHONE_HREF}
							className="font-semibold text-accent underline underline-offset-2"
						>
							{PHONE_DISPLAY}
						</a>
						.
					</p>
				</div>

				<form onSubmit={handleSubmit} className="space-y-4" noValidate>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
						<div>
							<label
								htmlFor="catering-name"
								className="block text-sm font-semibold text-foreground mb-1"
							>
								Your Name *
							</label>
							<input
								id="catering-name"
								type="text"
								required
								value={name}
								onChange={(e) => setName(e.target.value)}
								placeholder="e.g., Maya Patel"
								className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							/>
						</div>
						<div>
							<label
								htmlFor="catering-contact"
								className="block text-sm font-semibold text-foreground mb-1"
							>
								Phone or Email *
							</label>
							<input
								id="catering-contact"
								type="text"
								required
								value={contact}
								onChange={(e) => setContact(e.target.value)}
								placeholder="(818) 555-0123 or email"
								className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							/>
						</div>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
						<div>
							<label
								htmlFor="catering-type"
								className="block text-sm font-semibold text-foreground mb-1"
							>
								Event Type
							</label>
							<select
								id="catering-type"
								value={eventType}
								onChange={(e) => setEventType(e.target.value)}
								className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							>
								{EVENT_TYPES.map((type) => (
									<option key={type} value={type}>
										{type}
									</option>
								))}
							</select>
						</div>
						<div>
							<label
								htmlFor="catering-date"
								className="block text-sm font-semibold text-foreground mb-1"
							>
								Event Date
							</label>
							<input
								id="catering-date"
								type="date"
								value={eventDate}
								onChange={(e) => setEventDate(e.target.value)}
								className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							/>
						</div>
						<div>
							<label
								htmlFor="catering-guests"
								className="block text-sm font-semibold text-foreground mb-1"
							>
								Estimated Guests
							</label>
							<input
								id="catering-guests"
								type="number"
								min={1}
								value={guestCount}
								onChange={(e) => setGuestCount(e.target.value)}
								placeholder="e.g., 25"
								className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							/>
						</div>
					</div>

					<div>
						<label
							htmlFor="catering-notes"
							className="block text-sm font-semibold text-foreground mb-1"
						>
							Favorite Dishes &amp; Dietary Notes
						</label>
						<textarea
							id="catering-notes"
							rows={3}
							value={notes}
							onChange={(e) => setNotes(e.target.value)}
							placeholder="Pad Thai, Green Curry, vegan or gluten-free trays, spice levels..."
							className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						/>
					</div>

					{errorMsg && (
						<p role="alert" className="text-sm font-medium text-destructive">
							{errorMsg}
						</p>
					)}

					<div className="flex flex-col sm:flex-row gap-3 pt-1">
						<Button type="submit" size="lg" className="font-bold flex-1">
							Prepare Inquiry Summary
						</Button>
						<Button
							type="button"
							variant="outline"
							size="lg"
							asChild
							className="font-bold"
						>
							<a href={PHONE_HREF}>
								<Phone className="h-4 w-4" />
								<span>Call {PHONE_DISPLAY}</span>
							</a>
						</Button>
					</div>
				</form>

				{submittedSummary && (
					<div className="rounded-lg border border-border bg-muted/60 p-4 space-y-3">
						<div className="flex items-center justify-between gap-2">
							<p className="text-sm font-semibold text-foreground">
								Ready to share — call us at {PHONE_DISPLAY} to finalize:
							</p>
							<Button
								type="button"
								variant="outline"
								size="sm"
								onClick={handleCopy}
								className="font-semibold shrink-0"
							>
								{copied ? (
									<>
										<Check className="h-3.5 w-3.5 text-emerald-700" />
										<span>Copied</span>
									</>
								) : (
									<>
										<Copy className="h-3.5 w-3.5" />
										<span>Copy Summary</span>
									</>
								)}
							</Button>
						</div>
						<pre className="whitespace-pre-wrap text-xs sm:text-sm text-muted-foreground font-sans bg-white p-3 rounded border border-border">
							{submittedSummary}
						</pre>
					</div>
				)}
			</CardContent>
		</Card>
	);
}
