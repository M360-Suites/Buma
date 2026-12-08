"use client";

import { button } from "@/lib/button";
import { Icon } from "@iconify/react";
import { cartKey, NewCartItem } from "@/lib/cart";
import { useCart } from "./CartProvider";

export const QuantityStepper = ({
	quantity,
	onChange,
	label,
}: {
	quantity: number;
	onChange: (quantity: number) => void;
	label: string;
}) => (
	<div className='inline-flex items-center rounded-full border border-gray-200 bg-white'>
		<button
			type='button'
			onClick={() => onChange(quantity - 1)}
			className='flex h-8 w-8 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-100'
			aria-label={`Decrease quantity of ${label}`}
		>
			<Icon icon={quantity === 1 ? "mdi:trash-can-outline" : "mdi:minus"} className='h-4 w-4' />
		</button>
		<span className='min-w-6 text-center text-sm font-bold text-gray-900' aria-live='polite'>
			{quantity}
		</span>
		<button
			type='button'
			onClick={() => onChange(quantity + 1)}
			className='flex h-8 w-8 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-100'
			aria-label={`Increase quantity of ${label}`}
		>
			<Icon icon='mdi:plus' className='h-4 w-4' />
		</button>
	</div>
);

/** "Add" for a rate-card line, or a quantity stepper once it is in the cart. */
const AddToCartButton = ({
	item,
	variant = "compact",
}: {
	item: NewCartItem;
	variant?: "compact" | "block";
}) => {
	const { items, add, setQuantity } = useCart();
	const key = cartKey(item);
	const inCart = items.find((entry) => entry.key === key);
	const label = `${item.mediaName} ${item.option}`;

	if (inCart) {
		return (
			<QuantityStepper
				quantity={inCart.quantity}
				onChange={(quantity) => setQuantity(key, quantity)}
				label={label}
			/>
		);
	}

	return (
		<button
			type='button'
			onClick={() => add(item)}
			aria-label={`Add ${label} to cart`}
			className={
				variant === "block"
					? button({ variant: "primary", size: "md", className: "w-full" })
					: button({ variant: "dark", size: "sm", className: "shrink-0 gap-1" })
			}
		>
			<Icon icon='mdi:cart-plus' className={variant === "block" ? "h-5 w-5" : "h-4 w-4"} />
			{variant === "block" ? "Add to cart" : "Add"}
		</button>
	);
};

export default AddToCartButton;
