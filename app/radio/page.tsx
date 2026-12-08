import { Metadata } from "next";
import { getRadioStations } from "@/lib/media";
import RadioListing from "./RadioListing";

export const metadata: Metadata = {
	title: "Book Radio Ad Slots | Top Radio Stations in Nigeria | Buma",
	description:
		"Reach millions of listeners. Compare rankings and book advertisement slots for the best FM radio stations in Lagos and across Nigeria on Buma.",
	keywords: [
		"Radio advertising Nigeria",
		"FM station ad rates Lagos",
		"Radio airtime booking",
		"Nigeria radio stations reach",
		"Top radio stations for ads",
		"Radio publicity Nigeria",
		"Lagos Radio Stations",
		"Radio Marketing Africa",
	],
};

// Re-fetch inventory from Sanity at most every 5 minutes.
export const revalidate = 300;

export default async function Page() {
	const { items, error } = await getRadioStations();
	return <RadioListing stations={items} error={error} />;
}
