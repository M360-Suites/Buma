import { button } from "@/lib/button";
import Link from "next/link";
import { Icon } from "@iconify/react";

const steps = [
	{
		title: "Browse & compare",
		description:
			"Search billboards, radio, TV, PR outlets and creators, and compare their current rate cards side by side.",
		icon: "mdi:magnify",
	},
	{
		title: "Add to your cart",
		description:
			"Pick the exact lines you want, like a prime-time radio belt or a front-page position, and set quantities.",
		icon: "mdi:cart-outline",
	},
	{
		title: "Send your request",
		description:
			"Share your details and timeline. We confirm availability and final pricing, then book it for you.",
		icon: "mdi:send-outline",
	},
];

const HowItWorks = () => (
	<section id='how-it-works' className='scroll-mt-20 bg-white px-6 py-20 md:py-28'>
		<div className='mx-auto max-w-7xl'>
			<div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
				<div className='max-w-2xl'>
					<p className='text-sm font-semibold text-primary-purple'>How it works</p>
					<h2 className='mt-3 text-3xl font-bold leading-tight tracking-tight text-gray-950 md:text-5xl'>
						From brief to booked in three steps.
					</h2>
				</div>
				<Link
					href='/categories'
					className={button({ variant: "primary", size: "lg", className: "w-full sm:w-auto" })}
				>
					Start browsing
					<Icon icon='mdi:chevron-right' className='h-5 w-5' />
				</Link>
			</div>

			<ol className='mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6'>
				{steps.map((step, index) => (
					<li
						key={step.title}
						className='relative flex flex-col rounded-2xl border border-gray-200 bg-light-gray p-7 md:p-8'
					>
						<div className='flex items-center justify-between'>
							<span className='flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary-purple shadow-sm ring-1 ring-gray-200'>
								<Icon icon={step.icon} className='h-6 w-6' />
							</span>
							<span className='text-5xl font-bold tabular-nums leading-none text-gray-200'>
								{String(index + 1).padStart(2, "0")}
							</span>
						</div>
						<h3 className='mt-10 text-2xl font-bold text-gray-950'>{step.title}</h3>
						<p className='mt-3 leading-relaxed text-gray-600'>{step.description}</p>
						{index < steps.length - 1 && (
							<span
								aria-hidden
								className='absolute -right-[1.15rem] top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 md:flex'
							>
								<Icon icon='mdi:chevron-right' className='h-5 w-5' />
							</span>
						)}
					</li>
				))}
			</ol>
		</div>
	</section>
);

export default HowItWorks;
