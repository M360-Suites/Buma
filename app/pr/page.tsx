import { Metadata } from "next";
import { getPrMedia } from "@/lib/media";
import PrListing from "./PrListing";

export const metadata: Metadata = {
	title:
		"PR & Media Placements | Get Featured on Nigeria's Top News Sites",
	description:
		"Amplify your brand voice. Book sponsored posts, press releases, and media features on Nigeria's leading news and digital media platforms instantly.",
	keywords: [
		"PR distribution Nigeria",
		"Online news publication ads",
		"Press release service Nigeria",
		"Top news sites for features",
		"Media coverage Nigeria",
		"Digital PR Lagos",
		"Newspaper advertising Nigeria",
		"Media mentions Africa",
	],
};

// Re-fetch inventory from Sanity at most every 5 minutes.
export const revalidate = 300;

export default async function Page() {
	const { items, error } = await getPrMedia();
	return <PrListing media={items} error={error} />;
}
