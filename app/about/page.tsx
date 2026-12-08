import { button } from "@/lib/button";
import type { Metadata } from "next";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { Icon } from "@iconify/react";
import { hero1, hero2, hero3, hero4, hero5 } from "@/assets";
import WhatWeDo from "@/components/about/WhatWeDo";
import ChannelIndex, { channels } from "@/components/home/ChannelIndex";
import { getInventoryCounts } from "@/lib/media";

export const metadata: Metadata = {
	title: "About Buma | Media Intelligence & Planning Platform for Nigeria",
	description:
		"BUMA brings media options, rate cards, and contacts into one place so planners, buyers, and agencies can find the right options, compare prices, and plan campaigns faster.",
	alternates: { canonical: "https://www.mybuma.com/about" },
};

// Re-fetch inventory counts at most every 5 minutes.
export const revalidate = 300;

const audiences = [
	{
		title: "Media planners",
		verb: "Find",
		icon: "mdi:compass-outline",
		description: "Discover the right options for every brief and audience.",
	},
	{
		title: "Media buyers",
		verb: "Compare",
		icon: "mdi:scale-balance",
		description: "Weigh prices and placements across channels at a glance.",
	},
	{
		title: "Agencies",
		verb: "Plan",
		icon: "mdi:calendar-check-outline",
		description: "Turn briefs into ready-to-run campaigns, faster.",
	},
];

const SectionHeading = ({
	eyebrow,
	title,
	children,
}: {
	eyebrow: string;
	title: string;
	children?: React.ReactNode;
}) => (
	<div className='mb-12 max-w-2xl'>
		<p className='text-sm font-semibold text-primary-purple'>{eyebrow}</p>
		<h2 className='mt-2 text-3xl font-bold tracking-tight text-gray-950 md:text-5xl'>
			{title}
		</h2>
		{children && <p className='mt-5 text-lg leading-relaxed text-gray-600'>{children}</p>}
	</div>
);

const heroImages: Record<(typeof channels)[number]["key"], StaticImageData> = {
	ooh: hero1,
	radio: hero4,
	tv: hero5,
	pr: hero3,
	influencer: hero2,
};

const formatNumber = (value: number) => new Intl.NumberFormat("en-NG").format(value);

export default async function AboutPage() {
	const counts = await getInventoryCounts();

	return (
		<main>
			{/* Hero: copy on the left, a bento of channel photos (with live counts) on the right. */}
			<section className='overflow-hidden bg-gradient-to-br from-dark to-primary-purple px-6 py-14 text-white md:py-16'>
				<div className='mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14'>
					<div className='space-y-6'>
						<p className='text-sm font-semibold uppercase tracking-widest text-primary-purple-light'>
							About BUMA
						</p>
						<h1 className='text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl xl:text-6xl'>
							Media planning in Nigeria, all in one place.
						</h1>
						<p className='max-w-xl text-lg leading-relaxed text-gray-300'>
							BUMA is a media intelligence and planning platform. We bring media options, rate
							cards, and contacts into one place, so planners can find, compare and book
							without the chase.
						</p>
						<div className='flex flex-wrap items-center gap-6 pt-1'>
							<Link
								href='/categories'
								className={button({ variant: "primary", size: "lg" })}
							>
								Browse media
								<Icon icon='mdi:chevron-right' className='h-4 w-4' />
							</Link>
							<Link
								href='/contact'
								className='text-sm font-semibold text-white underline-offset-4 hover:underline'
							>
								Talk to us
							</Link>
						</div>
						{counts && (
							<p className='flex items-baseline gap-3 border-t border-white/10 pt-6 text-gray-400'>
								<span className='text-3xl font-bold tabular-nums text-white'>
									{formatNumber(Object.values(counts).reduce((sum, count) => sum + count, 0))}
								</span>
								listings across {channels.length} channels, updated live
							</p>
						)}
					</div>

					<div className='grid h-[340px] grid-cols-3 grid-rows-2 gap-3 sm:h-[420px]'>
						{channels.map((channel, index) => (
							<Link
								key={channel.key}
								href={channel.href}
								className={`group relative overflow-hidden rounded-2xl bg-white/5 ${index === 0 ? "col-span-2" : ""}`}
							>
								<Image
									src={heroImages[channel.key]}
									alt=''
									fill
									sizes='(min-width: 1024px) 30vw, 60vw'
									className='object-cover transition duration-700 group-hover:scale-105'
									priority={index < 2}
								/>
								<span className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent' />
								<span className='absolute inset-x-3 bottom-3 flex items-end justify-between gap-2'>
									<span className='text-sm font-bold leading-tight sm:text-base'>{channel.title}</span>
									{counts && (
										<span className='hidden shrink-0 rounded-full bg-white px-2.5 py-1 text-xs font-bold tabular-nums text-gray-950 sm:inline'>
											{formatNumber(counts[channel.key])}
										</span>
									)}
								</span>
							</Link>
						))}
					</div>
				</div>
			</section>

			<WhatWeDo />

			{/* Coverage */}
			<section className='bg-light-gray px-6 py-20 md:py-28'>
				<div className='mx-auto max-w-7xl'>
					<SectionHeading eyebrow='Our coverage' title='Every channel, one search away.'>
						We cover the channels that move Nigerian audiences, plus a directory of the
						agencies behind them.
					</SectionHeading>
					<ChannelIndex
						counts={counts}
						extra={{
							title: "Agency Directory",
							description: "Nigerian media and advertising agencies, listed.",
							icon: "mdi:domain",
							note: "Coming soon",
						}}
					/>
				</div>
			</section>

			{/* Vision & Mission: editorial rows, label on the left, statement on the right. */}
			<section className='bg-white px-6 py-20 md:py-28'>
				<div className='mx-auto max-w-7xl divide-y divide-gray-200 border-y border-gray-200'>
					<div className='grid gap-4 py-12 md:grid-cols-[14rem_1fr] md:gap-12 md:py-16'>
						<p className='flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gray-500 md:self-start md:pt-4'>
							<Icon icon='mdi:eye-outline' className='h-5 w-5 text-primary-purple' />
							Our vision
						</p>
						<p className='text-3xl font-bold leading-tight tracking-tight text-gray-950 md:text-5xl'>
							To be the <span className='text-primary-purple'>most trusted place</span> for
							planning and buying media across Africa.
						</p>
					</div>
					<div className='grid gap-4 py-12 md:grid-cols-[14rem_1fr] md:gap-12 md:py-16'>
						<p className='flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gray-500 md:self-start md:pt-4'>
							<Icon icon='mdi:flag-outline' className='h-5 w-5 text-primary-purple' />
							Our mission
						</p>
						<div>
							<p className='text-3xl font-bold leading-tight tracking-tight text-gray-950 md:text-5xl'>
								To make media planning <span className='text-primary-purple'>simple, clear, and fast.</span>
							</p>
							<p className='mt-6 max-w-2xl text-lg leading-relaxed text-gray-600'>
								We do this by putting accurate media information, rates, and contacts in one
								place for everyone who plans, buys, and sells media.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Who it's for */}
			<section className='bg-light-gray px-6 py-20 md:py-28'>
				<div className='mx-auto max-w-7xl'>
					<SectionHeading eyebrow='Who uses BUMA' title='Find. Compare. Plan.'>
						Built for the people who turn a brief into a campaign.
					</SectionHeading>
					<ul className='grid gap-4 md:grid-cols-3 md:gap-6'>
						{audiences.map((audience) => (
							<li
								key={audience.title}
								className='flex flex-col rounded-2xl border border-gray-200 bg-white p-7 md:p-8'
							>
								<div className='flex items-center justify-between'>
									<span className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary-purple/10 text-primary-purple'>
										<Icon icon={audience.icon} className='h-6 w-6' />
									</span>
									<span className='rounded-full bg-light-gray px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-purple'>
										{audience.verb}
									</span>
								</div>
								<h3 className='mt-8 text-2xl font-bold text-gray-950'>{audience.title}</h3>
								<p className='mt-2 leading-relaxed text-gray-600'>{audience.description}</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* CTA: solid purple so it reads as separate from the dark footer below. */}
			<section className='bg-primary-purple px-6 py-20 text-white md:py-24'>
				<div className='mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end'>
					<div>
						<h2 className='text-3xl font-bold tracking-tight md:text-5xl'>
							Planning your next campaign?
						</h2>
						<p className='mt-4 max-w-xl text-lg text-white/80'>
							Tell us what you need and we&apos;ll help you find the right media at the right
							price.
						</p>
					</div>
					<div className='flex flex-wrap items-center gap-6'>
						<Link
							href='/categories'
							className={button({ variant: "white", size: "lg" })}
						>
							Browse media
							<Icon icon='mdi:chevron-right' className='h-4 w-4' />
						</Link>
						<Link
							href='/contact'
							className='text-sm font-semibold text-white underline-offset-4 hover:underline'
						>
							Book a consultation
						</Link>
					</div>
				</div>
			</section>
		</main>
	);
}
