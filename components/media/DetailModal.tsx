"use client";

import { button } from "@/lib/button";
import { ReactNode, useEffect } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { CartCategory } from "@/lib/cart";
import { ToneClasses } from "./tones";
import { useOutletCartCount } from "./useOutletCartCount";

interface DetailModalProps {
	tone: ToneClasses;
	category: CartCategory;
	mediaId: string;
	avatar: ReactNode;
	eyebrow: ReactNode;
	eyebrowClassName?: string;
	title: string;
	onClose: () => void;
	children: ReactNode;
}

/** Modal shell shared by every media listing's rate card view. */
const DetailModal = ({
	tone,
	category,
	mediaId,
	avatar,
	eyebrow,
	eyebrowClassName,
	title,
	onClose,
	children,
}: DetailModalProps) => {
	const inCart = useOutletCartCount(category, mediaId);

	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") onClose();
		};
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", onKey);
		};
	}, [onClose]);

	return (
		<div
			className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6'
			onClick={onClose}
		>
			<div
				role='dialog'
				aria-modal='true'
				aria-label={title}
				className='flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-fadeIn'
				onClick={(event) => event.stopPropagation()}
			>
				<div className='flex items-start justify-between gap-4 border-b border-gray-100 p-5'>
					<div className='flex items-center gap-4'>
						{avatar}
						<div>
							<p
								className={`text-xs font-bold uppercase tracking-[0.18em] ${eyebrowClassName ?? tone.accentText}`}
							>
								{eyebrow}
							</p>
							<h2 className='mt-1 text-xl font-bold text-gray-950'>{title}</h2>
						</div>
					</div>
					<button
						type='button'
						onClick={onClose}
						className='rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900'
						aria-label='Close details'
					>
						<Icon icon='mdi:close' className='text-2xl' />
					</button>
				</div>

				<div className='flex-1 space-y-5 overflow-y-auto p-5'>{children}</div>

				<div className='flex flex-col gap-3 border-t border-gray-100 bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between'>
					<p className='text-sm text-gray-600'>
						{inCart > 0 ? (
							<>
								<span className='font-bold text-gray-900'>
									{inCart} item{inCart === 1 ? "" : "s"}
								</span>{" "}
								from {title} in your cart
							</>
						) : (
							"Pick the rate-card lines you want with Add."
						)}
					</p>
					<Link
						href='/cart'
						className={button({ variant: "primary", size: "md" })}
					>
						Go to cart
						<Icon icon='mdi:chevron-right' className='h-4 w-4' />
					</Link>
				</div>
			</div>
		</div>
	);
};

export default DetailModal;
