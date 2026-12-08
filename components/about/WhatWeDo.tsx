"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";

const pillars = [
	{
		title: "Media options",
		icon: "mdi:view-grid-outline",
		description: "Every channel worth considering, from a Lekki billboard to a regional radio slot.",
	},
	{
		title: "Rate cards",
		icon: "mdi:tag-outline",
		description: "Current prices side by side, so comparing options takes minutes, not weeks.",
	},
	{
		title: "Contacts",
		icon: "mdi:card-account-phone-outline",
		description: "The right people at each media owner and agency, ready when you need them.",
	},
];

/* Small illustrations, one per pillar. Decorative only. */
type ArtProps = { delay: (ms: number) => string };

const MediaOptionsArt = ({ delay }: ArtProps) => (
	<div className='flex flex-wrap gap-2'>
		{[
			["mdi:billboard", "Billboards"],
			["mdi:radio", "Radio"],
			["mdi:television-classic", "TV"],
			["mdi:newspaper-variant-outline", "PR & News"],
			["mdi:account-star-outline", "Influencers"],
		].map(([icon, label], i) => (
			<span
				key={label}
				className='reveal-child inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700'
				style={{ transitionDelay: delay(300 + i * 70) }}
			>
				<Icon icon={icon} className='h-4 w-4 text-primary-purple' />
				{label}
			</span>
		))}
	</div>
);

const RateCardArt = ({ delay }: ArtProps) => (
	<div className='overflow-hidden rounded-xl border border-gray-200 bg-white'>
		{["Prime-time radio spot", "Front-page colour ad", "Sponsored Instagram post"].map((row, i) => (
			<div
				key={row}
				className='reveal-child flex items-center justify-between gap-4 border-b border-gray-100 px-4 py-3 text-sm last:border-0'
				style={{ transitionDelay: delay(300 + i * 90) }}
			>
				<span className='font-medium text-gray-700'>{row}</span>
				<span className='h-2.5 w-16 rounded-full bg-primary-purple/20' />
			</div>
		))}
	</div>
);

const ContactsArt = ({ delay }: ArtProps) => (
	<div className='flex flex-col gap-2'>
		{[
			["Station manager", "bg-primary-purple"],
			["Media owner", "bg-gray-900"],
			["Agency lead", "bg-primary-purple-light"],
		].map(([role, color], i) => (
			<div
				key={role}
				className='reveal-child flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-2.5'
				style={{ transitionDelay: delay(300 + i * 90) }}
			>
				<span className={`flex h-8 w-8 items-center justify-center rounded-full text-white ${color}`}>
					<Icon icon='mdi:account' className='h-4 w-4' />
				</span>
				<span className='text-sm font-medium text-gray-700'>{role}</span>
				<Icon icon='mdi:phone-outline' className='ml-auto h-4 w-4 text-gray-400' />
			</div>
		))}
	</div>
);

const art = [MediaOptionsArt, RateCardArt, ContactsArt];

/**
 * One pillar card. When `shown` flips on, the card and its parts blur and
 * stagger in (offset by `enterDelay`); when it flips off they blur out together.
 */
const PillarCard = ({
	index,
	shown,
	enterDelay = 0,
	className = "",
}: {
	index: number;
	shown: boolean;
	enterDelay?: number;
	className?: string;
}) => {
	const pillar = pillars[index];
	const Art = art[index];
	const delay = (ms: number) => (shown ? `${enterDelay + ms}ms` : "0ms");

	return (
		<div
			data-revealed={shown}
			aria-hidden={!shown || undefined}
			className={`reveal rounded-3xl border border-gray-200 bg-light-gray p-7 md:p-10 ${className}`}
			style={{ transitionDelay: delay(0) }}
		>
			<div className='flex items-start justify-between'>
				<span
					className='reveal-child flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-purple text-white'
					style={{ transitionDelay: delay(60) }}
				>
					<Icon icon={pillar.icon} className='h-7 w-7' />
				</span>
				<span
					className='reveal-child text-6xl font-bold leading-none tabular-nums text-gray-200'
					style={{ transitionDelay: delay(60) }}
				>
					{String(index + 1).padStart(2, "0")}
				</span>
			</div>
			<h3
				className='reveal-child mt-8 text-2xl font-bold text-gray-950 md:text-3xl'
				style={{ transitionDelay: delay(140) }}
			>
				{pillar.title}
			</h3>
			<p
				className='reveal-child mt-3 max-w-md text-lg leading-relaxed text-gray-600'
				style={{ transitionDelay: delay(220) }}
			>
				{pillar.description}
			</p>
			<div className='mt-8'>
				<Art delay={delay} />
			</div>
		</div>
	);
};

const Intro = () => (
	<>
		<p className='text-sm font-semibold text-primary-purple'>What we do</p>
		<h2 className='mt-3 text-3xl font-bold leading-tight tracking-tight text-gray-950 md:text-5xl'>
			Everything a media buyer needs, without the chase.
		</h2>
		<p className='mt-5 max-w-md text-lg leading-relaxed text-gray-600'>
			Media buyers, agencies, and brands use BUMA to find the right options, compare prices,
			and book campaigns faster.
		</p>
	</>
);

/**
 * "What we do".
 * Desktop: the section pins for a few screens of scroll; scroll progress picks
 * the active pillar, and only that card is on stage (the next one blurs in as
 * the previous blurs out, so you never see the next card early).
 * Mobile: a plain list where each card blurs in as it scrolls into view.
 */
const WhatWeDo = () => {
	const trackRef = useRef<HTMLDivElement>(null);
	const listRefs = useRef<(HTMLDivElement | null)[]>([]);
	const [active, setActive] = useState(0);
	const [revealed, setRevealed] = useState<boolean[]>(() => pillars.map(() => false));

	// Desktop: map scroll progress through the tall track to a pillar index.
	useEffect(() => {
		const onScroll = () => {
			const track = trackRef.current;
			if (!track || track.offsetParent === null) return;
			const rect = track.getBoundingClientRect();
			const scrollable = rect.height - window.innerHeight;
			const progress = Math.min(Math.max(-rect.top / scrollable, 0), 0.999);
			setActive(Math.floor(progress * pillars.length));
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, []);

	// Mobile: reveal each card once it is well into view.
	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					const index = Number((entry.target as HTMLElement).dataset.index);
					setRevealed((current) => current.map((value, i) => (i === index ? true : value)));
					observer.unobserve(entry.target);
				});
			},
			{ threshold: 0.35 },
		);
		listRefs.current.forEach((el) => el && observer.observe(el));
		return () => observer.disconnect();
	}, []);

	const jumpTo = (index: number) => {
		const track = trackRef.current;
		if (!track) return;
		const top = track.getBoundingClientRect().top + window.scrollY;
		const scrollable = track.offsetHeight - window.innerHeight;
		window.scrollTo({ top: top + scrollable * ((index + 0.5) / pillars.length), behavior: "smooth" });
	};

	return (
		<section className='bg-white'>
			{/* Desktop: pinned stage */}
			<div ref={trackRef} className='relative hidden h-[300vh] lg:block'>
				<div className='sticky top-[72px] flex h-[calc(100vh-72px)] items-center px-6'>
					<div className='mx-auto grid w-full max-w-7xl grid-cols-[1fr_1.3fr] items-center gap-20'>
						<div>
							<Intro />
							<ol className='mt-10 space-y-1'>
								{pillars.map((pillar, index) => (
									<li key={pillar.title}>
										<button
											type='button'
											onClick={() => jumpTo(index)}
											className={`flex w-full items-center gap-4 py-2 text-left text-lg font-semibold transition-colors ${
												active === index ? "text-gray-950" : "text-gray-400 hover:text-gray-600"
											}`}
										>
											<span
												className={`h-0.5 transition-all duration-500 ${
													active === index ? "w-10 bg-primary-purple" : "w-5 bg-gray-300"
												}`}
											/>
											<span className='text-sm tabular-nums'>{String(index + 1).padStart(2, "0")}</span>
											{pillar.title}
										</button>
									</li>
								))}
							</ol>
						</div>

						{/* All cards share one grid cell; only the active one is shown. */}
						<div className='grid'>
							{pillars.map((pillar, index) => (
								<PillarCard
									key={pillar.title}
									index={index}
									shown={active === index}
									enterDelay={250}
									className={`col-start-1 row-start-1 self-center ${active === index ? "" : "pointer-events-none"}`}
								/>
							))}
						</div>
					</div>
				</div>
			</div>

			{/* Mobile and tablet: stacked list */}
			<div className='px-6 py-20 md:py-28 lg:hidden'>
				<div className='mx-auto max-w-7xl'>
					<Intro />
					<div className='mt-12 space-y-6'>
						{pillars.map((pillar, index) => (
							<div
								key={pillar.title}
								data-index={index}
								ref={(el) => {
									listRefs.current[index] = el;
								}}
							>
								<PillarCard index={index} shown={revealed[index]} />
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default WhatWeDo;
