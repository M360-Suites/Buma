"use client";

import { useCart } from "@/components/cart/CartProvider";
import { CartCategory } from "@/lib/cart";

/** Number of cart units from one outlet (all its rate-card lines). */
export const useOutletCartCount = (category: CartCategory, mediaId: string) => {
	const { items } = useCart();
	return items
		.filter((item) => item.category === category && item.mediaId === mediaId)
		.reduce((sum, item) => sum + item.quantity, 0);
};
