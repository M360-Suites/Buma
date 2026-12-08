import Body from "@/components/categories/Body";
import ListSpace from "@/components/ListSpace";
import { getBillboards } from "@/lib/media";
import { Metadata } from "next";

export const metadata: Metadata = {
	title:
		"Billboards & OOH Advertising | Premium Outdoor Slots in Nigeria",
	description:
		"Discover and book premium outdoor advertising spaces across Africa. From digital LEDs to unipoles and wall drapes, find the best OOH spots on Buma.",
	keywords: [
		"Billboard advertising Lagos",
		"Nigeria outdoor advertising",
		"OOH media buying Nigeria",
		"Book billboards Africa",
		"Wall drapes ads Lagos",
		"Unipole billboard rates",
		"Gantry ads Nigeria",
		"Bridge panel advertising",
	],
};

// Re-fetch inventory from Sanity at most every 5 minutes.
export const revalidate = 300;

export default async function CategoriesPage() {
	const { items, error } = await getBillboards();
	return (
		<div>
			<Body billboards={items} error={error} />
			<ListSpace />
		</div>
	);
}
