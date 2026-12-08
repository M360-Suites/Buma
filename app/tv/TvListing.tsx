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
	ModalStat,
	PricingGroups,
} from "@/components/media/parts";
import { toCartItem } from "@/lib/cart";
import {
	countTvRateCards,
	formatLabel,
	formatTvLowestPrice,
	getTvPricingGroups,
} from "@/components/mediaFormatters";
import { TvStation } from "@/types/media";

const cartBase = (station: TvStation) => ({
	category: "tv" as const,
	mediaId: station._id,
	mediaName: station.name,
	image: station.logo,
});

const getSearchText = (station: TvStation) => [
	station.name,
	station.category,
	station.transmissionType,
	station.mediaOwner,
	...(station.coverage || []),
	...(station.programmes || []),
	...(station.advertType || []),
	...getTvPricingGroups(station).flatMap((group) => [
		group.title,
		...group.items.map((item) => item.label),
	]),
];

const TvListing = ({ stations, error }: { stations: TvStation[]; error?: string }) => (
	<MediaListing
		items={stations}
		error={error}
		tone='slate'
		activeHref='/tv'
		hero={{
			badge: "TV media options",
			title: "TV Advertising",
			description:
				"Search live TV stations, transmission types, programmes and rate options for your campaign.",
			searchPlaceholder: "Search stations, coverage, transmission or programmes...",
			popularTags: ["National", "Commercial", "Terrestrial", "Satellite", "Sponsored"],
		}}
		inventoryLabel='Television Media'
		noun={["station", "stations"]}
		waitlist={{
			icon: "mdi:television-classic",
			title: "No TV stations available yet",
			description:
				"TV station options will appear here once they are ready. You can still request a curated TV plan from the team.",
		}}
		getKey={(station) => station._id}
		getSearchText={getSearchText}
		renderCard={(station, tone, openDetails) => (
			<MediaCard
				tone={tone}
				category='tv'
				mediaId={station._id}
				avatar={<Avatar src={station.logo} alt={station.name} size={56} />}
				badge={
					station.category && (
						<Chip className={`font-bold ${tone.chip}`}>{formatLabel(station.category)}</Chip>
					)
				}
				title={station.name}
				onOpenDetails={openDetails}
			>
				<div className='mb-6 space-y-2 text-xs text-gray-500'>
					{station.transmissionType && (
						<p className='flex items-center gap-2'>
							<Icon icon='mdi:access-point' className='h-4 w-4 shrink-0 text-primary-purple' />
							{formatLabel(station.transmissionType)}
						</p>
					)}
					<p className='flex items-center gap-2'>
						<Icon icon='mdi:map-marker' className='h-4 w-4 shrink-0' />
						{station.coverage?.join(", ") || "Coverage pending"}
					</p>
					<p className='flex items-center gap-2'>
						<Icon icon='mdi:television-classic' className='h-4 w-4 shrink-0' />
						{station.programmes?.join(", ") || "Programmes pending"}
					</p>
				</div>

				<div className='mb-6 grid grid-cols-2 gap-2'>
					<CardStat label='Category' value={formatLabel(station.category)} />
					<CardStat label='Price From' value={formatTvLowestPrice(station)} />
				</div>

				<div className='mb-6 flex flex-wrap gap-2'>
					{(station.runOfSpotPricing || []).slice(0, 2).map((item) => (
						<Chip key={item.duration} className={tone.chip}>
							{formatLabel(item.duration)}
						</Chip>
					))}
					{(station.advertSpotPricing || []).slice(0, 2).map((item) => (
						<Chip key={`advert-${item.duration}`} className='bg-indigo-50 text-indigo-700'>
							{formatLabel(item.duration)}
						</Chip>
					))}
				</div>
			</MediaCard>
		)}
		renderDetails={(station, tone, close) => (
			<DetailModal
				tone={tone}
				category='tv'
				mediaId={station._id}
				avatar={<Avatar src={station.logo} alt={station.name} size={64} />}
				eyebrow={`${formatLabel(station.category)} TV Station`}
				eyebrowClassName='text-slate-500'
				title={station.name}
				onClose={close}
			>
				<div className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
					<ModalStat label='Transmission Type' value={formatLabel(station.transmissionType)} />
					<ModalStat label='Coverage' value={station.coverage?.join(", ") || "Not specified"} />
					<ModalStat label='Rate Cards' value={countTvRateCards(station)} />
				</div>

				<ChipSection
					title='Advert Formats Accepted'
					items={station.advertType}
					chipClassName={tone.chip}
					format={formatLabel}
				/>
				<ChipSection title='Programmes' items={station.programmes} chipClassName={tone.chip} />

				<DetailsSection
					title='Station Details'
					linkClassName={tone.link}
					rows={[
						{ label: "Media Owner", value: station.mediaOwner },
						{ label: "Ownership Group", value: station.ownershipGroup },
						{ label: "Website", value: station.website, href: station.website },
						{
							label: "Contact Person",
							value:
								station.contactPerson &&
								`${station.contactPerson} (${station.role || "Manager"})`,
						},
					]}
				/>

				<PricingGroups
					groups={getTvPricingGroups(station)}
					iconClassName='text-slate-600'
					buildItem={(group, item) =>
						toCartItem(cartBase(station), group.title, item.label, item.price)
					}
				/>
			</DetailModal>
		)}
	/>
);

export default TvListing;
