"use client";

import { Fragment, ReactNode, useMemo, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import ListSpace from "@/components/ListSpace";
import CategorySwitcher from "@/components/categories/CategorySwitcher";
import CategoryWaitlist from "@/components/categories/CategoryWaitlist";
import { MediaTone, ToneClasses, tones } from "./tones";

interface MediaListingProps<T> {
	items: T[];
	error?: string;
	tone: MediaTone;
	activeHref: string;
	hero: {
		badge: string;
		title: string;
		description: string;
		searchPlaceholder: string;
		popularTags?: string[];
	};
	inventoryLabel: string;
	noun: [singular: string, plural: string];
	waitlist: { icon: string; title: string; description: string };
	getKey: (item: T) => string;
	getSearchText: (item: T) => (string | undefined)[];
	renderCard: (item: T, tone: ToneClasses, openDetails: () => void) => ReactNode;
	renderDetails: (item: T, tone: ToneClasses, close: () => void) => ReactNode;
}

/**
 * Shared page body for the Radio, TV, PR and Influencer listings: hero search,
 * category switcher, results grid, empty state and a details modal.
 * Data is fetched on the server and passed in as `items`.
 */
function MediaListing<T>({
	items,
	error,
	tone: toneName,
	activeHref,
	hero,
	inventoryLabel,
	noun,
	waitlist,
	getKey,
	getSearchText,
	renderCard,
	renderDetails,
}: MediaListingProps<T>) {
	const tone = tones[toneName];
	const [searchTerm, setSearchTerm] = useState("");
	const [selected, setSelected] = useState<T | null>(null);
	const resultsRef = useRef<HTMLElement>(null);

	const searchIndex = useMemo(
		() =>
			items.map((item) => ({
				item,
				text: getSearchText(item).filter(Boolean).join(" ").toLowerCase(),
			})),
		[items, getSearchText],
	);

	const filtered = useMemo(() => {
		const query = searchTerm.trim().toLowerCase();
		if (!query) return items;
		return searchIndex
			.filter((entry) => entry.text.includes(query))
			.map((entry) => entry.item);
	}, [items, searchIndex, searchTerm]);

	const handleSearch = (value: string) => {
		setSearchTerm(value);
		if (value) {
			resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	};

	const closeDetails = () => setSelected(null);

	return (
		<div className='flex min-h-screen flex-col bg-gray-50'>
			<section
				className={`relative overflow-hidden bg-gradient-to-br px-6 py-20 text-center text-white md:py-28 ${tone.heroGradient}`}
			>
				<div className={`pattern-dots absolute inset-0 ${tone.heroDots}`} />

				<div className='relative z-10 mx-auto max-w-4xl space-y-8'>
					<div
						className={`inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest backdrop-blur-md ${tone.heroMuted}`}
					>
						<span className='flex h-2 w-2 rounded-full bg-green-400' />
						{hero.badge}
					</div>

					<h1 className='text-5xl font-extrabold tracking-tight md:text-7xl'>
						{hero.title}
					</h1>

					<p
						className={`mx-auto max-w-2xl text-xl leading-relaxed opacity-90 md:text-2xl ${tone.heroMuted}`}
					>
						{hero.description}
					</p>

					<div className='mx-auto mt-12 max-w-2xl'>
						<div className='relative'>
							<input
								type='search'
								aria-label={hero.searchPlaceholder}
								placeholder={hero.searchPlaceholder}
								className={`w-full rounded-full bg-white py-5 pl-14 pr-12 text-lg text-gray-900 shadow-2xl transition focus:outline-none focus:ring-4 ${tone.searchRing}`}
								value={searchTerm}
								onChange={(event) => handleSearch(event.target.value)}
							/>
							<Icon
								icon='mdi:magnify'
								className={`absolute left-5 top-1/2 h-7 w-7 -translate-y-1/2 ${tone.searchIcon}`}
							/>
							{searchTerm && (
								<button
									type='button'
									onClick={() => handleSearch("")}
									className='absolute right-5 top-1/2 -translate-y-1/2 rounded-full p-1 transition hover:bg-gray-100'
									aria-label='Clear search'
								>
									<Icon icon='mdi:close' className='h-5 w-5 text-gray-400' />
								</button>
							)}
						</div>
					</div>

					{hero.popularTags?.length ? (
						<div className='flex flex-wrap justify-center gap-3 text-sm'>
							<span className={tone.heroSubtle}>Popular:</span>
							{hero.popularTags.map((tag) => (
								<button
									key={tag}
									type='button'
									onClick={() => handleSearch(tag)}
									className={`rounded-md px-3 py-1 transition hover:bg-white/10 hover:text-white ${tone.heroMuted}`}
								>
									{tag}
								</button>
							))}
						</div>
					) : null}
				</div>
			</section>

			<CategorySwitcher activeHref={activeHref} />

			<main
				ref={resultsRef}
				className='mx-auto w-full max-w-7xl flex-1 scroll-mt-24 px-6 py-12'
			>
				<div className='mb-8'>
					<p className={`text-sm font-semibold ${tone.eyebrow}`}>{inventoryLabel}</p>
					<h2 className='text-2xl font-bold text-gray-900'>
						{filtered.length} {filtered.length === 1 ? noun[0] : noun[1]} found
					</h2>
				</div>

				{error && (
					<div className='mb-6 rounded-2xl border border-red-100 bg-red-50 p-5 text-sm font-medium text-red-700'>
						{error}
					</div>
				)}

				{filtered.length === 0 ? (
					<CategoryWaitlist
						icon={waitlist.icon}
						title={waitlist.title}
						description={waitlist.description}
						searchTerm={searchTerm}
						accentClassName={tone.accentText}
					/>
				) : (
					<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
						{filtered.map((item) => (
							<Fragment key={getKey(item)}>
								{renderCard(item, tone, () => setSelected(item))}
							</Fragment>
						))}
					</div>
				)}
			</main>

			{selected && renderDetails(selected, tone, closeDetails)}

			<ListSpace />
		</div>
	);
}

export default MediaListing;
