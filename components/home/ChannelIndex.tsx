import Link from "next/link";
import { Icon } from "@iconify/react";
import { InventoryCounts } from "@/lib/media";

export const channels: {
	key: keyof InventoryCounts;
	title: string;
	description: string;
	icon: string;
	href: string;
	unit: [string, string];
}[] = [
	{
		key: "ooh",
		title: "Out of Home",
		description: "Billboards, gantries, LEDs, wall panels and bridge panels.",
		icon: "mdi:billboard",
		href: "/categories",
		unit: ["billboard", "billboards"],
	},
	{
		key: "radio",
		title: "Radio",
		description: "Belts, jingles, sponsored programmes and live mentions.",
		icon: "mdi:radio-tower",
		href: "/radio",
		unit: ["station", "stations"],
	},
	{
		key: "tv",
		title: "TV",
		description: "Spots, sponsorships and live coverage on national and regional TV.",
		icon: "mdi:television-classic",
		href: "/tv",
		unit: ["station", "stations"],
	},
	{
		key: "pr",
		title: "PR & News Media",
		description: "Print and digital placements, public notices and special positions.",
		icon: "mdi:newspaper-variant-outline",
		href: "/pr",
		unit: ["outlet", "outlets"],
	},
	{
		key: "influencer",
		title: "Influencers",
		description: "Creators across Instagram, TikTok, YouTube and Facebook.",
		icon: "mdi:account-star",
		href: "/influencers",
		unit: ["creator", "creators"],
	},
];

const formatCount = (count: number, [one, many]: [string, string]) =>
	`${new Intl.NumberFormat("en-NG").format(count)} ${count === 1 ? one : many}`;

/** The five channels as a bordered index, with live listing counts when available. */
const ChannelIndex = ({
	counts,
	extra,
}: {
	counts: InventoryCounts | null;
	/** Optional trailing row, e.g. a coming-soon channel. */
	extra?: { title: string; description: string; icon: string; note: string };
}) => (
	<ul className='divide-y divide-gray-200 border-y border-gray-200'>
		{channels.map((channel) => (
			<li key={channel.key}>
				<Link
					href={channel.href}
					className='group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 py-6 md:grid-cols-[auto_minmax(0,16rem)_1fr_auto] md:gap-x-8'
				>
					<Icon
						icon={channel.icon}
						className='h-7 w-7 text-gray-400 transition-[color,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:text-primary-purple'
					/>
					<h3 className='text-xl font-bold text-gray-950 transition-[color,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 group-hover:text-primary-purple md:text-2xl'>
						{channel.title}
					</h3>
					<p className='col-start-2 row-start-2 text-sm text-gray-500 transition-[translate] delay-[40ms] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 md:col-start-3 md:row-start-1 md:text-base'>
						{channel.description}
					</p>
					<span className='col-start-3 row-span-2 row-start-1 flex items-center gap-3 md:col-start-4 md:row-span-1'>
						{counts && (
							<span className='hidden whitespace-nowrap text-sm font-semibold text-gray-900 sm:inline'>
								{formatCount(counts[channel.key], channel.unit)}
							</span>
						)}
						<span className='flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-700 transition-colors duration-150 group-hover:border-gray-300 group-active:border-primary-purple group-active:bg-primary-purple group-active:text-white'>
							<Icon icon='mdi:chevron-right' className='block h-5 w-5' />
						</span>
					</span>
				</Link>
			</li>
		))}
		{extra && (
			<li className='grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 py-6 opacity-70 md:grid-cols-[auto_minmax(0,16rem)_1fr_auto] md:gap-x-8'>
				<Icon icon={extra.icon} className='h-7 w-7 text-gray-400' />
				<h3 className='text-xl font-bold text-gray-950 md:text-2xl'>{extra.title}</h3>
				<p className='col-start-2 row-start-2 text-sm text-gray-500 md:col-start-3 md:row-start-1 md:text-base'>
					{extra.description}
				</p>
				<span className='col-start-3 row-span-2 row-start-1 rounded-full bg-gray-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gray-500 md:col-start-4 md:row-span-1'>
					{extra.note}
				</span>
			</li>
		)}
	</ul>
);

export default ChannelIndex;
