import { Metadata } from "next";
import Hero from "@/components/Hero";
import ChannelIndex from "@/components/home/ChannelIndex";
import HowItWorks from "@/components/HowItWorks";
import Advantages from "@/components/Advantages";
import Clients from "@/components/Clients";
import { getInventoryCounts } from "@/lib/media";

export const metadata: Metadata = {
	title: "Buma | Book Billboards, Radio & PR Ads in Nigeria",
	description:
		"The ultimate media buying platform in Africa. Compare rates and book billboard spaces, radio slots, and PR placements in Lagos and across Nigeria instantly.",
};

// Re-fetch inventory counts at most every 5 minutes.
export const revalidate = 300;

export default async function Home() {
	const counts = await getInventoryCounts();

	return (
		<div className='min-h-screen'>
			<Hero />
			<Clients />

			<section className='bg-light-gray px-6 py-20 md:py-28'>
				<div className='mx-auto max-w-7xl'>
					<div className='mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
						<div className='max-w-2xl'>
							<p className='text-sm font-semibold text-primary-purple'>Media channels</p>
							<h2 className='mt-2 text-3xl font-bold tracking-tight text-gray-950 md:text-5xl'>
								What would you like to advertise on?
							</h2>
						</div>
						<p className='max-w-sm text-gray-500'>
							Every listing comes with its current rate card, so you can compare before
							you commit.
						</p>
					</div>
					<ChannelIndex counts={counts} />
				</div>
			</section>

			<Advantages />
			<HowItWorks />
		</div>
	);
}
