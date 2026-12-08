import { getPriceAmount } from "@/components/mediaFormatters";
import { Pricing } from "@/types/media";

export type CartCategory = "ooh" | "radio" | "tv" | "pr" | "influencer";

export const categoryLabels: Record<CartCategory, string> = {
	ooh: "Billboard / OOH",
	radio: "Radio",
	tv: "TV",
	pr: "PR x Media",
	influencer: "Influencer",
};

/** One rate-card line a customer wants to book. */
export interface CartItem {
	key: string;
	category: CartCategory;
	mediaId: string;
	mediaName: string;
	image?: string;
	group: string;
	option: string;
	unitPrice?: number;
	currency: string;
	quantity: number;
}

export type NewCartItem = Omit<CartItem, "key" | "quantity">;

export const cartKey = (item: Pick<CartItem, "category" | "mediaId" | "group" | "option">) =>
	`${item.category}:${item.mediaId}:${item.group}:${item.option}`;

/** Build a cart line from a media record and one of its pricing rows. */
export const toCartItem = (
	base: Pick<CartItem, "category" | "mediaId" | "mediaName" | "image">,
	group: string,
	option: string,
	pricing?: Pricing,
): NewCartItem => ({
	...base,
	group,
	option,
	unitPrice: getPriceAmount(pricing),
	currency: (pricing?.currency || "ngn").toUpperCase(),
});

export const formatMoney = (amount: number, currency = "NGN") =>
	new Intl.NumberFormat("en-NG", {
		style: "currency",
		currency,
		maximumFractionDigits: 0,
	}).format(amount);

export const cartCount = (items: CartItem[]) =>
	items.reduce((sum, item) => sum + item.quantity, 0);

/** Totals per currency for priced lines, plus how many lines are quote-only. */
export const cartTotals = (items: CartItem[]) => {
	const byCurrency: Record<string, number> = {};
	let unpriced = 0;
	for (const item of items) {
		if (typeof item.unitPrice === "number") {
			byCurrency[item.currency] =
				(byCurrency[item.currency] || 0) + item.unitPrice * item.quantity;
		} else {
			unpriced += 1;
		}
	}
	return { byCurrency, unpriced };
};

export const formatTotals = (items: CartItem[]) => {
	const { byCurrency, unpriced } = cartTotals(items);
	const priced = Object.entries(byCurrency).map(([currency, amount]) =>
		formatMoney(amount, currency),
	);
	const parts = priced.length ? [priced.join(" + ")] : [];
	if (unpriced) parts.push(`${unpriced} line${unpriced === 1 ? "" : "s"} on request`);
	return parts.join(" + ") || "Request quote";
};

const linePrice = (item: CartItem) =>
	typeof item.unitPrice === "number"
		? `${formatMoney(item.unitPrice, item.currency)} each = ${formatMoney(
				item.unitPrice * item.quantity,
				item.currency,
			)}`
		: "price on request";

/** Plain-text cart summary for the CRM `message` field. */
export const formatCartSummary = (items: CartItem[]) =>
	[
		`Cart (${cartCount(items)} items):`,
		...items.map(
			(item, index) =>
				`${index + 1}. [${categoryLabels[item.category]}] ${item.mediaName}, ${item.group}: ${item.option} x${item.quantity} (${linePrice(item)})`,
		),
		`Estimated total: ${formatTotals(items)}`,
	].join("\n");

/** Compact JSON of the cart for the CRM `cart_items` field. */
export const serializeCart = (items: CartItem[]) =>
	JSON.stringify(
		items.map(({ category, mediaId, mediaName, group, option, unitPrice, currency, quantity }) => ({
			category,
			mediaId,
			mediaName,
			group,
			option,
			unitPrice: unitPrice ?? null,
			currency,
			quantity,
		})),
	);
