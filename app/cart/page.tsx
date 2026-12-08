import { Metadata } from "next";
import CartCheckout from "./CartCheckout";

export const metadata: Metadata = {
	title: "Your Cart | Buma",
	description: "Review the media slots you've picked and send your booking request to the Buma team.",
	robots: { index: false, follow: false },
};

export default function CartPage() {
	return <CartCheckout />;
}
