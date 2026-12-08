"use client";

import { Icon } from "@iconify/react";
import MediaListing from "@/components/media/MediaListing";
import MediaCard from "@/components/media/MediaCard";
import DetailModal from "@/components/media/DetailModal";
import {
	Avatar,
	CardStat,
	Chip,
	ChipSection,
	DetailsSection,
	ModalSection,
	ModalStat,
} from "@/components/media/parts";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { toCartItem } from "@/lib/cart";
import {
	formatLabel,
	formatPrLowestPrice,
	formatPriceValue,
	getPrMediaPricingItems,
} from "@/components/mediaFormatters";
import { PrMedia } from "@/types/media";

const getSearchText = (item: PrMedia) => [
	item.name,
	item.category,
	item.location,
	...(item.mediaCategories || []),
	...(item.coverage || []),
	...(item.contentCategory || []),
	...(item.audienceType || []),
	...getPrMediaPricingItems(item).map((pricing) => pricing.label),
];

const cartBase = (item: PrMedia) => ({
	category: "pr" as const,
	mediaId: item._id,
	mediaName: item.name,
	image: item.logo,
});

const PrListing = ({ media, error }: { media: PrMedia[]; error?: string }) => (
	<MediaListing
		items={media}
		error={error}
		tone='emerald'
		activeHref='/pr'
		hero={{
			badge: "PR x Media Options",
			title: "PR & Media Placements",
			description:
				"Publish rate cards, public notices, press releases and sponsored positions across top print and digital media agencies.",
			searchPlaceholder: "Search agencies, publications, positions or markets...",
			popularTags: ["Print", "Online News", "Public Notice", "Product Launch", "Politics"],
		}}
		inventoryLabel='PR x Media Inventory'
		noun={["outlet", "outlets"]}
		waitlist={{
			icon: "mdi:newspaper-variant-outline",
			title: "No PR x Media outlets available yet",
			description:
				"PR and media placements will appear here once they are ready. You can still request a curated PR plan from the team.",
		}}
		getKey={(item) => item._id}
		getSearchText={getSearchText}
		renderCard={(item, tone, openDetails) => {
			const pricingItems = getPrMediaPricingItems(item);
			return (
				<MediaCard
					tone={tone}
					category='pr'
					mediaId={item._id}
					avatar={<Avatar src={item.logo} alt={item.name} size={56} />}
					badge={
						item.mediaCategories?.[0] && (
							<Chip className={`font-bold ${tone.chip}`}>
								{formatLabel(item.mediaCategories[0])}
							</Chip>
						)
					}
					title={item.name}
					onOpenDetails={openDetails}
				>
					<div className='mb-6 space-y-2 text-xs text-gray-500'>
						<p className='flex items-center gap-2'>
							<Icon icon='mdi:map-marker' className='h-4 w-4 shrink-0' />
							{item.coverage?.join(", ") || item.location || "Circulation pending"}
						</p>
					</div>

					<div className='mb-6 grid grid-cols-2 gap-2'>
						<CardStat label='Placements' value={pricingItems.length} />
						<CardStat label='Price From' value={formatPrLowestPrice(item)} />
					</div>

					{pricingItems.length > 0 && (
						<div className='mb-6 flex flex-wrap gap-2'>
							{pricingItems.slice(0, 3).map((pricing, index) => (
								<Chip key={`${pricing.label}-${index}`} className={tone.chip}>
									{pricing.label}
								</Chip>
							))}
						</div>
					)}
				</MediaCard>
			);
		}}
		renderDetails={(item, tone, close) => {
			const pricingItems = getPrMediaPricingItems(item);
			return (
				<DetailModal
					tone={tone}
					category='pr'
					mediaId={item._id}
					avatar={<Avatar src={item.logo} alt={item.name} size={64} />}
					eyebrow={
						item.mediaCategories?.map(formatLabel).join(", ") ||
						(item.category ? formatLabel(item.category) : "PR x Media")
					}
					title={item.name}
					onClose={close}
				>
					<div className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
						<ModalStat
							label='Coverage / Circulation'
							value={item.coverage?.join(", ") || "Not specified"}
						/>
						<ModalStat label='Location' value={item.location || "Nigeria"} />
						<ModalStat label='Rates & Placements' value={pricingItems.length} />
					</div>

					<ChipSection
						title='Content Categories'
						items={item.contentCategory}
						chipClassName={tone.chip}
						format={formatLabel}
					/>
					<ChipSection
						title='Audience Types'
						items={item.audienceType}
						chipClassName='bg-teal-50 text-teal-700'
						format={formatLabel}
					/>

					{pricingItems.length > 0 && (
						<ModalSection
							title='Standard Rates & Placements'
							icon='mdi:cash-multiple'
							iconClassName={tone.accentText}
						>
							<div className='grid grid-cols-1 gap-2 sm:grid-cols-2'>
								{pricingItems.map((pricing, index) => (
									<div
										key={`${pricing.label}-${index}`}
										className='rounded-lg bg-gray-50 px-4 py-3'
									>
										<div className='flex items-center justify-between gap-4'>
											<div>
												<p className='text-sm font-semibold text-gray-800'>{pricing.label}</p>
												{pricing.category && (
													<p className='text-[10px] text-gray-400'>{pricing.category}</p>
												)}
											</div>
											<div className='flex items-center gap-3'>
												<p className='text-sm font-bold text-gray-950'>
													{formatPriceValue(pricing.price)}
												</p>
												<AddToCartButton
													item={toCartItem(
														cartBase(item),
														pricing.category || "Rates",
														pricing.label,
														pricing.price,
													)}
												/>
											</div>
										</div>
										{pricing.description && (
											<p className='mt-1 text-xs text-gray-500'>{pricing.description}</p>
										)}
									</div>
								))}
							</div>
						</ModalSection>
					)}

					<DetailsSection
						title='Contact & Company Info'
						linkClassName={tone.link}
						rows={[
							{ label: "Website", value: item.website, href: item.website },
							{ label: "Email", value: item.companyEmail },
							{ label: "Phone", value: item.companyPhone },
							{
								label: "Contact",
								value: item.contactPerson && `${item.contactPerson} (${item.role || "Lead"})`,
							},
						]}
					/>
				</DetailModal>
			);
		}}
	/>
);

export default PrListing;
