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
	countRadioRateCards,
	formatLabel,
	formatRadioLowestPrice,
	getRadioPricingGroups,
} from "@/components/mediaFormatters";
import { RadioStation } from "@/types/media";

const formatNumber = (value?: number) =>
	typeof value === "number" ? new Intl.NumberFormat("en-NG").format(value) : "N/A";

const cartBase = (station: RadioStation) => ({
	category: "radio" as const,
	mediaId: station._id,
	mediaName: station.name,
	image: station.logo || station.image,
});

const getSearchText = (station: RadioStation) => [
	station.name,
	station.frequency,
	station.location,
	station.mediaOwner,
	...(station.coverage || []),
	...(station.programmes || []),
	...(station.programmeType || []),
	...(station.language || []),
	...getRadioPricingGroups(station).flatMap((group) => [
		group.title,
		...group.items.map((item) => item.label),
	]),
];

const RadioListing = ({
	stations,
	error,
}: {
	stations: RadioStation[];
	error?: string;
}) => (
	<MediaListing
		items={stations}
		error={error}
		tone='purple'
		activeHref='/radio'
		hero={{
			badge: "Radio media options",
			title: "Radio Advertising",
			description:
				"Search live radio stations, frequencies, coverage areas, programmes and rate options for your campaign.",
			searchPlaceholder: "Search stations, frequencies, coverage or programmes...",
		}}
		inventoryLabel='Radio Inventory'
		noun={["station", "stations"]}
		waitlist={{
			icon: "mdi:radio-tower",
			title: "No radio stations available yet",
			description:
				"Radio station options will appear here once they are ready. You can still request a curated radio plan from the team.",
		}}
		getKey={(station) => station._id}
		getSearchText={getSearchText}
		renderCard={(station, tone, openDetails) => (
			<MediaCard
				tone={tone}
				category='radio'
				mediaId={station._id}
				avatar={
					<Avatar src={station.logo || station.image} alt={station.name} size={56} />
				}
				badge={
					station.frequency && (
						<Chip className={`font-bold ${tone.chip}`}>{station.frequency}</Chip>
					)
				}
				title={station.name}
				onOpenDetails={openDetails}
			>
				<div className='mb-6 space-y-2 text-xs text-gray-500'>
					<p className='flex items-center gap-2'>
						<Icon icon='mdi:map-marker' className='h-4 w-4 shrink-0' />
						{station.coverage?.join(", ") || station.location || "Coverage pending"}
					</p>
					<p className='flex items-center gap-2'>
						<Icon icon='mdi:playlist-music' className='h-4 w-4 shrink-0' />
						{station.programmes?.join(", ") || "Programmes pending"}
					</p>
				</div>

				<div className='mb-6 grid grid-cols-2 gap-2'>
					<CardStat
						label='Transmission'
						value={station.transmissionType ? formatLabel(station.transmissionType) : "FM Radio"}
					/>
					<CardStat label='Price From' value={formatRadioLowestPrice(station)} />
				</div>

				<div className='mb-6 flex flex-wrap gap-2'>
					{(station.beltPricing || []).slice(0, 3).map((item) => (
						<Chip key={item.belt} className={tone.chip}>
							{formatLabel(item.belt)}
						</Chip>
					))}
				</div>
			</MediaCard>
		)}
		renderDetails={(station, tone, close) => (
			<DetailModal
				tone={tone}
				category='radio'
				mediaId={station._id}
				avatar={
					<Avatar src={station.logo || station.image} alt={station.name} size={64} />
				}
				eyebrow={station.frequency || "Radio Station"}
				title={station.name}
				onClose={close}
			>
				<div className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
					<ModalStat label='Listenership' value={formatNumber(station.listenership)} />
					<ModalStat
						label='Coverage'
						value={station.coverage?.join(", ") || station.location || "Not specified"}
					/>
					<ModalStat label='Rate Cards' value={countRadioRateCards(station)} />
				</div>

				<ChipSection
					title='Programme Types'
					items={station.programmeType}
					chipClassName={tone.chip}
					format={formatLabel}
				/>
				<ChipSection title='Programmes' items={station.programmes} chipClassName={tone.chip} />

				<DetailsSection
					title='Station Contacts & Owner'
					linkClassName={tone.link}
					rows={[
						{ label: "Media Owner", value: station.mediaOwner },
						{ label: "Website", value: station.website, href: station.website },
						{
							label: "Contact",
							value:
								station.contactPerson &&
								`${station.contactPerson} (${station.role || "Manager"})`,
						},
					]}
				/>

				<PricingGroups
					groups={getRadioPricingGroups(station)}
					iconClassName={tone.accentText}
					buildItem={(group, item) =>
						toCartItem(cartBase(station), group.title, item.label, item.price)
					}
				/>
			</DetailModal>
		)}
	/>
);

export default RadioListing;
