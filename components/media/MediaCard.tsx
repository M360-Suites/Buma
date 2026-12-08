"use client";

import { button } from "@/lib/button";
import { ReactNode } from "react";
import { Icon } from "@iconify/react";
import { CartCategory } from "@/lib/cart";
import { ToneClasses } from "./tones";
import { useOutletCartCount } from "./useOutletCartCount";

interface MediaCardProps {
	tone: ToneClasses;
	category: CartCategory;
	mediaId: string;
	avatar: ReactNode;
	badge?: ReactNode;
	title: string;
	titleClassName?: string;
	children: ReactNode;
	detailsLabel?: string;
	onOpenDetails: () => void;
}

/** Card shell shared by every media listing. Booking happens in the details modal. */
const MediaCard = ({
	tone,
	category,
	mediaId,
	avatar,
	badge,
	title,
	titleClassName = "text-lg",
	children,
	detailsLabel = "View rates & add to cart",
	onOpenDetails,
}: MediaCardProps) => {
	const inCart = useOutletCartCount(category, mediaId);

	return (
		<article className='group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl'>
			<div>
				<div className='mb-4 flex items-start justify-between gap-3'>
					{avatar}
					<div className='flex flex-col items-end gap-2'>
						{badge}
						{inCart > 0 && (
							<span className='inline-flex items-center gap-1 rounded-full bg-primary-purple px-2.5 py-1 text-[11px] font-bold text-white'>
								<Icon icon='mdi:cart-check' className='h-3.5 w-3.5' />
								In cart · {inCart}
							</span>
						)}
					</div>
				</div>

				<h3
					className={`mb-2 line-clamp-1 font-bold text-gray-900 transition ${titleClassName} ${tone.titleHover}`}
				>
					{title}
				</h3>

				{children}
			</div>

			<button
				type='button'
				onClick={onOpenDetails}
				className={button({ variant: "dark", size: "md", className: "w-full" })}
			>
				<Icon icon='mdi:cart-plus' className='h-5 w-5' />
				{detailsLabel}
			</button>
		</article>
	);
};

export default MediaCard;
