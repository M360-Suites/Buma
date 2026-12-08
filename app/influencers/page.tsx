import { Metadata } from "next";
import { getInfluencers } from "@/lib/media";
import InfluencerListing from "./InfluencerListing";

export const metadata: Metadata = {
	title: "Influencer Marketing in Nigeria | Book Top Creators | Buma",
	description:
		"Find and book Nigerian influencers and creators. Compare Instagram, TikTok, Facebook and YouTube reach and deliverable pricing in one place.",
	keywords: [
		"Influencer marketing Nigeria",
		"Nigerian influencers rates",
		"Book influencers Lagos",
		"TikTok influencers Nigeria",
		"Instagram influencer pricing",
		"Creator marketing Africa",
	],
};

// Re-fetch inventory from Sanity at most every 5 minutes.
export const revalidate = 300;

export default async function Page() {
	const { items, error } = await getInfluencers();
	return <InfluencerListing influencers={items} error={error} />;
}
