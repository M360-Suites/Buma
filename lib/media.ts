import { mediaClient } from "@/lib/sanity";
import {
	GET_BILLBOARDS,
	GET_INFLUENCERS,
	GET_PR_MEDIA,
	GET_RADIO_STATIONS,
	GET_TV_STATIONS,
} from "@/lib/queries";
import { Billboard } from "@/types/billboard";
import { Influencer, PrMedia, RadioStation, TvStation } from "@/types/media";

export type MediaResult<T> = { items: T[]; error?: string };

const fetchInventory = async <T>(
	query: string,
	errorMessage: string,
): Promise<MediaResult<T>> => {
	try {
		const items = await mediaClient.fetch<T[]>(query);
		return { items: items || [] };
	} catch (error) {
		console.error(error);
		return { items: [], error: errorMessage };
	}
};

export const getBillboards = () =>
	fetchInventory<Billboard>(
		GET_BILLBOARDS,
		"We could not load billboard inventory right now.",
	);

export const getRadioStations = () =>
	fetchInventory<RadioStation>(
		GET_RADIO_STATIONS,
		"We could not load radio stations right now.",
	);

export const getTvStations = () =>
	fetchInventory<TvStation>(
		GET_TV_STATIONS,
		"We could not load TV stations right now.",
	);

export const getPrMedia = () =>
	fetchInventory<PrMedia>(
		GET_PR_MEDIA,
		"We could not load PR & Media outlets right now.",
	);

export const getInfluencers = () =>
	fetchInventory<Influencer>(
		GET_INFLUENCERS,
		"We could not load influencers right now.",
	);

export type InventoryCounts = Record<
	"ooh" | "radio" | "tv" | "pr" | "influencer",
	number
>;

/** Number of listings per channel, or null if Sanity can't be reached. */
export const getInventoryCounts = async (): Promise<InventoryCounts | null> => {
	try {
		return await mediaClient.fetch<InventoryCounts>(`{
			"ooh": count(*[_type == "billboard"]),
			"radio": count(*[_type == "radioStation"]),
			"tv": count(*[_type == "tvStation"]),
			"pr": count(*[_type in ["prMedia", "prAgency", "newsOutlet"]]),
			"influencer": count(*[_type == "influencer"])
		}`);
	} catch (error) {
		console.error(error);
		return null;
	}
};
