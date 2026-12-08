import { Metadata } from "next";
import { getTvStations } from "@/lib/media";
import TvListing from "./TvListing";

export const metadata: Metadata = {
	title: "Book TV Ad Slots | TV Stations in Nigeria | Buma",
	description:
		"Compare rate cards and book commercials, sponsorships and spot adverts on national, regional and satellite TV stations across Nigeria on Buma.",
	keywords: [
		"TV advertising Nigeria",
		"TV commercial rates Nigeria",
		"Book TV ad slots",
		"Television advertising Lagos",
		"Satellite TV ads Africa",
		"TV sponsorship Nigeria",
	],
};

// Re-fetch inventory from Sanity at most every 5 minutes.
export const revalidate = 300;

export default async function Page() {
	const { items, error } = await getTvStations();
	return <TvListing stations={items} error={error} />;
}
