"use client";

import {
	createContext,
	ReactNode,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useReducer,
	useRef,
} from "react";
import { toast } from "sonner";
import { CartItem, cartKey, NewCartItem } from "@/lib/cart";

const STORAGE_KEY = "buma-cart-v1";

type Action =
	| { type: "hydrate"; items: CartItem[] }
	| { type: "add"; item: NewCartItem }
	| { type: "setQuantity"; key: string; quantity: number }
	| { type: "remove"; key: string }
	| { type: "clear" };

const reducer = (items: CartItem[], action: Action): CartItem[] => {
	switch (action.type) {
		case "hydrate":
			return action.items;
		case "add": {
			const key = cartKey(action.item);
			const existing = items.find((item) => item.key === key);
			if (existing) {
				return items.map((item) =>
					item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
				);
			}
			return [...items, { ...action.item, key, quantity: 1 }];
		}
		case "setQuantity":
			return action.quantity <= 0
				? items.filter((item) => item.key !== action.key)
				: items.map((item) =>
						item.key === action.key
							? { ...item, quantity: Math.min(action.quantity, 999) }
							: item,
					);
		case "remove":
			return items.filter((item) => item.key !== action.key);
		case "clear":
			return [];
	}
};

interface CartContextValue {
	items: CartItem[];
	add: (item: NewCartItem) => void;
	setQuantity: (key: string, quantity: number) => void;
	remove: (key: string) => void;
	clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
	const [items, dispatch] = useReducer(reducer, []);
	const hydrated = useRef(false);

	// Load the saved cart after mount so server and client render the same HTML.
	useEffect(() => {
		try {
			const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
			if (Array.isArray(saved)) dispatch({ type: "hydrate", items: saved });
		} catch {
			// Ignore a corrupt or unavailable store.
		}
		hydrated.current = true;
	}, []);

	useEffect(() => {
		if (!hydrated.current) return;
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
		} catch {
			// Storage full or blocked: the cart still works for this visit.
		}
	}, [items]);

	const add = useCallback((item: NewCartItem) => {
		dispatch({ type: "add", item });
		toast.success("Added to cart", {
			description: `${item.mediaName}: ${item.option}`,
			action: { label: "View cart", onClick: () => (window.location.href = "/cart") },
		});
	}, []);
	const setQuantity = useCallback(
		(key: string, quantity: number) => dispatch({ type: "setQuantity", key, quantity }),
		[],
	);
	const remove = useCallback((key: string) => dispatch({ type: "remove", key }), []);
	const clear = useCallback(() => dispatch({ type: "clear" }), []);

	const value = useMemo(
		() => ({ items, add, setQuantity, remove, clear }),
		[items, add, setQuantity, remove, clear],
	);

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
	const context = useContext(CartContext);
	if (!context) throw new Error("useCart must be used inside <CartProvider>");
	return context;
};
