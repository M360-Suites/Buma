"use client";

import { ReactNode } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { logo as defaultLogo } from "@/assets";
import { formatPriceValue } from "@/components/mediaFormatters";
import { Pricing } from "@/types/media";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { NewCartItem } from "@/lib/cart";

/** Square logo tile, or a round photo for people. */
export const Avatar = ({
	src,
	alt,
	size,
	round = false,
}: {
	src?: string;
	alt: string;
	size: 56 | 64;
	round?: boolean;
}) => (
	<div
		className={`flex shrink-0 items-center justify-center overflow-hidden bg-white shadow-sm ${
			size === 64 ? "h-16 w-16" : "h-14 w-14"
		} ${
			round
				? "rounded-full border-2 border-orange-100 p-0.5"
				: "rounded-xl border border-gray-100 p-1"
		}`}
	>
		<Image
			src={src || defaultLogo}
			alt={alt}
			width={size}
			height={size}
			className={`h-full w-full ${round ? "rounded-full object-cover" : "object-contain"}`}
		/>
	</div>
);

export const Chip = ({
	children,
	className,
}: {
	children: ReactNode;
	className: string;
}) => (
	<span className={`rounded-full px-3 py-1 text-xs font-semibold ${className}`}>
		{children}
	</span>
);

/** Small labelled value used in cards. */
export const CardStat = ({
	label,
	value,
}: {
	label: ReactNode;
	value: ReactNode;
}) => (
	<div className='rounded-xl border border-gray-100 bg-gray-50 p-3'>
		<p className='mb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400'>
			{label}
		</p>
		<p className='text-sm font-bold text-gray-800'>{value}</p>
	</div>
);

/** Labelled value used along the top of detail modals. */
export const ModalStat = ({
	label,
	value,
}: {
	label: string;
	value: ReactNode;
}) => (
	<div className='rounded-xl bg-gray-50 p-4'>
		<p className='text-xs font-semibold uppercase tracking-wide text-gray-400'>
			{label}
		</p>
		<p className='mt-1 text-sm font-bold text-gray-900'>{value}</p>
	</div>
);

export const ModalSection = ({
	title,
	icon,
	iconClassName,
	children,
}: {
	title: string;
	icon?: string;
	iconClassName?: string;
	children: ReactNode;
}) => (
	<section className='rounded-xl border border-gray-100 p-4'>
		<div className='mb-3 flex items-center gap-2'>
			{icon && <Icon icon={icon} className={`h-5 w-5 ${iconClassName}`} />}
			<h3 className='text-sm font-bold text-gray-950'>{title}</h3>
		</div>
		{children}
	</section>
);

export const ChipSection = ({
	title,
	items,
	chipClassName,
	format = (value) => value,
}: {
	title: string;
	items?: string[];
	chipClassName: string;
	format?: (value: string) => string;
}) =>
	items?.length ? (
		<ModalSection title={title}>
			<div className='flex flex-wrap gap-2'>
				{items.map((item) => (
					<Chip key={item} className={chipClassName}>
						{format(item)}
					</Chip>
				))}
			</div>
		</ModalSection>
	) : null;

/** Key/value details such as owner, website and contact person. */
export const DetailsSection = ({
	title,
	rows,
	linkClassName,
}: {
	title: string;
	rows: { label: string; value?: string; href?: string }[];
	linkClassName: string;
}) => {
	const visible = rows.filter((row) => row.value);
	if (!visible.length) return null;

	return (
		<ModalSection title={title}>
			<div className='grid grid-cols-1 gap-3 text-xs sm:grid-cols-2'>
				{visible.map((row) => (
					<div key={row.label}>
						<span className='text-gray-400'>{row.label}: </span>
						{row.href ? (
							<a
								href={row.href}
								target='_blank'
								rel='noopener noreferrer'
								className={`font-semibold underline ${linkClassName}`}
							>
								{row.value}
							</a>
						) : (
							<span className='font-semibold text-gray-800'>{row.value}</span>
						)}
					</div>
				))}
			</div>
		</ModalSection>
	);
};

export interface PricingGroup {
	title: string;
	icon: string;
	items: { label: string; price?: Pricing; description?: string }[];
}

export const PricingGroups = ({
	groups,
	iconClassName,
	buildItem,
}: {
	groups: PricingGroup[];
	iconClassName: string;
	/** Turns a price row into a cart line; adds an "Add" button to each row. */
	buildItem?: (group: PricingGroup, item: PricingGroup["items"][number]) => NewCartItem;
}) => (
	<div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
		{groups.map((group) => (
			<ModalSection
				key={group.title}
				title={group.title}
				icon={group.icon}
				iconClassName={iconClassName}
			>
				{group.items.length ? (
					<div className='space-y-2'>
						{group.items.map((item) => (
							<div
								key={`${group.title}-${item.label}`}
								className='rounded-lg bg-gray-50 px-3 py-2'
							>
								<div className='flex items-center justify-between gap-3'>
									<span className='text-sm font-medium text-gray-700'>
										{item.label}
									</span>
									<span className='ml-auto text-sm font-bold text-gray-950'>
										{formatPriceValue(item.price)}
									</span>
									{buildItem && <AddToCartButton item={buildItem(group, item)} />}
								</div>
								{item.description && (
									<p className='mt-1 text-xs text-gray-400'>{item.description}</p>
								)}
							</div>
						))}
					</div>
				) : (
					<p className='text-sm text-gray-400'>No price entered</p>
				)}
			</ModalSection>
		))}
	</div>
);
