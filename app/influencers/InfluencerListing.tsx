"use client";

import { Icon } from "@iconify/react";
import MediaListing from "@/components/media/MediaListing";
import MediaCard from "@/components/media/MediaCard";
import DetailModal from "@/components/media/DetailModal";
import { Avatar, Chip, ModalSection } from "@/components/media/parts";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { toCartItem } from "@/lib/cart";
import { formatLabel, formatPriceValue } from "@/components/mediaFormatters";
import { Influencer } from "@/types/media";

const primaryFollowers = (influencer: Influencer) => {
	const metrics: [string, string | undefined][] = [
		["Instagram", influencer.igFollowers],
		["TikTok", influencer.tiktokFollowers],
		["Facebook", influencer.facebookFollowers],
		["YouTube", influencer.ytSubscribers],
	];
	return metrics.find(([, value]) => value) || ["Audience", "N/A"];
};

const cartBase = (influencer: Influencer) => ({
	category: "influencer" as const,
	mediaId: influencer._id,
	mediaName: influencer.name,
	image: influencer.image,
});

const getSearchText = (influencer: Influencer) => [
	influencer.name,
	influencer.category,
	influencer.igFollowers,
	influencer.facebookFollowers,
	influencer.ytSubscribers,
	influencer.ytViews,
	influencer.tiktokFollowers,
	...(influencer.postPricing || []).flatMap((item) => [item.name, item.description]),
];

const InfluencerListing = ({
	influencers,
	error,
}: {
	influencers: Influencer[];
	error?: string;
}) => (
	<MediaListing
		items={influencers}
		error={error}
		tone='orange'
		activeHref='/influencers'
		hero={{
			badge: "Creator media options",
			title: "Influencer Marketing",
			description:
				"Search live creator profiles, audience metrics, platform reach and deliverable pricing for your campaign.",
			searchPlaceholder: "Search by name, category, platform or deliverable...",
		}}
		inventoryLabel='Creator Inventory'
		noun={["influencer", "influencers"]}
		waitlist={{
			icon: "mdi:account-star",
			title: "No influencers available yet",
			description:
				"Influencer options will appear here once they are ready. You can still request a curated creator plan from the team.",
		}}
		getKey={(influencer) => influencer._id}
		getSearchText={getSearchText}
		renderCard={(influencer, tone, openDetails) => {
			const [platform, followers] = primaryFollowers(influencer);
			return (
				<MediaCard
					tone={tone}
					category='influencer'
					mediaId={influencer._id}
					avatar={<Avatar src={influencer.image} alt={influencer.name} size={64} round />}
					title={influencer.name}
					titleClassName='text-xl'
					onOpenDetails={openDetails}
				>
					<div className='mb-6 flex flex-wrap gap-2'>
						<Chip className='bg-gray-100 text-gray-600'>{formatLabel(influencer.category)}</Chip>
						{(influencer.postPricing || []).slice(0, 2).map((item) => (
							<Chip key={item.name} className={tone.chip}>
								{item.name}
							</Chip>
						))}
					</div>

					<div className='mb-6 grid grid-cols-2 gap-2'>
						<div className='rounded-xl border border-orange-100/50 bg-orange-50 p-3'>
							<p className='mb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-500'>
								{platform}
							</p>
							<p className='text-base font-bold text-gray-900'>{followers}</p>
						</div>
						<button
							type='button'
							onClick={openDetails}
							className='rounded-xl border border-orange-100/50 bg-orange-50 p-3 text-left transition hover:border-orange-300 hover:bg-orange-100'
						>
							<p className='mb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-500'>
								Rates
							</p>
							<p className='text-base font-bold text-gray-900'>View full prices</p>
						</button>
					</div>

					<div className='mb-6 grid grid-cols-2 gap-2 text-xs text-gray-500'>
						{(
							[
								["mdi:instagram", influencer.igFollowers],
								["mdi:music-note", influencer.tiktokFollowers],
								["mdi:facebook", influencer.facebookFollowers],
								["mdi:youtube", influencer.ytSubscribers],
							] as const
						).map(([icon, value]) => (
							<p key={icon} className='flex items-center gap-1'>
								<Icon icon={icon} className='h-4 w-4' />
								{value || "N/A"}
							</p>
						))}
					</div>
				</MediaCard>
			);
		}}
		renderDetails={(influencer, tone, close) => {
			const metrics: [string, string | undefined, string][] = [
				["Instagram Followers", influencer.igFollowers, "mdi:instagram"],
				["Facebook Followers", influencer.facebookFollowers, "mdi:facebook"],
				["YouTube Subscribers", influencer.ytSubscribers, "mdi:youtube"],
				["YouTube Views", influencer.ytViews, "mdi:eye-outline"],
				["TikTok Followers", influencer.tiktokFollowers, "mdi:music-note"],
			];
			const deliverables = influencer.postPricing || [];

			return (
				<DetailModal
					tone={tone}
					category='influencer'
					mediaId={influencer._id}
					avatar={<Avatar src={influencer.image} alt={influencer.name} size={64} round />}
					eyebrow={`${formatLabel(influencer.category)} Influencer`}
					title={influencer.name}
					onClose={close}
				>
					<div className='grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5'>
						{metrics.map(([label, value, icon]) => (
							<div key={label} className='rounded-xl bg-orange-50 p-4'>
								<div className='mb-2 flex items-center gap-2 text-orange-500'>
									<Icon icon={icon} className='h-4 w-4' />
									<p className='text-[10px] font-semibold uppercase tracking-wide text-gray-500'>
										{label}
									</p>
								</div>
								<p className='text-sm font-bold text-gray-900'>{value || "N/A"}</p>
							</div>
						))}
					</div>

					<ModalSection
						title={`Posts & Pricing · ${deliverables.length} deliverable${deliverables.length === 1 ? "" : "s"}`}
					>
						{deliverables.length ? (
							<div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
								{deliverables.map((item) => (
									<div key={`${influencer._id}-${item.name}`} className='rounded-xl bg-gray-50 p-4'>
										<div className='flex items-start justify-between gap-4'>
											<div>
												<p className='font-bold text-gray-950'>{item.name || "Deliverable"}</p>
												{item.description && (
													<p className='mt-1 text-sm leading-5 text-gray-500'>{item.description}</p>
												)}
											</div>
											<p className='shrink-0 text-sm font-bold text-gray-950'>
												{formatPriceValue(item.pricing)}
											</p>
										</div>
										<div className='mt-3 flex justify-end'>
											<AddToCartButton
												item={toCartItem(
													cartBase(influencer),
													"Deliverables",
													item.name || "Deliverable",
													item.pricing,
												)}
											/>
										</div>
									</div>
								))}
							</div>
						) : (
							<p className='text-sm text-gray-400'>No deliverables entered</p>
						)}
					</ModalSection>
				</DetailModal>
			);
		}}
	/>
);

export default InfluencerListing;
