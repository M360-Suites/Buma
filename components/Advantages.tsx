import Link from "next/link";
import { Icon } from "@iconify/react";

const advantages = [
	{
		title: "We handle everything",
		description: "Negotiation, booking and confirmation with every media owner, managed by our team.",
		icon: "mdi:handshake-outline",
	},
	{
		title: "Competitive rates",
		description: "We buy directly from media owners, so the rate card you see is the rate you get.",
		icon: "mdi:tag-outline",
	},
	{
		title: "Fast turnaround",
		description: "Campaign options and availability back to you within 24 hours of your request.",
		icon: "mdi:clock-fast",
	},
	{
		title: "Proof of delivery",
		description: "Confirmation, photos and performance updates sent to you once your campaign runs.",
		icon: "mdi:check-decagram-outline",
	},
];

const Advantages = () => (
	<section className='bg-dark px-5 py-14 text-white md:px-6 md:py-28'>
		<div className='mx-auto grid max-w-7xl grid-cols-1 gap-8 md:gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20'>
			<div className='lg:pt-2'>
				<p className='text-sm font-semibold text-primary-purple-light'>Why Buma</p>
				<h2 className='mt-3 text-3xl font-bold leading-tight tracking-tight md:text-5xl'>
					One request. Every channel. We handle the rest.
				</h2>
				<p className='mt-4 max-w-md text-base leading-relaxed text-gray-400 md:mt-5 md:text-lg'>
					Skip the calls to a dozen media houses. Tell us what you want to run and our team
					books it end to end.
				</p>
				<Link
					href='/contact'
					className='mt-6 inline-flex items-center gap-1 text-base md:mt-8 font-semibold text-white underline-offset-4 hover:underline'
				>
					Talk to our team
					<Icon icon='mdi:chevron-right' className='h-5 w-5' />
				</Link>
			</div>

			{/* 2x2 grid; the 1px gaps over a tinted background draw the dividing lines. */}
			<ul className='grid grid-cols-1 gap-px overflow-hidden bg-white/10 sm:grid-cols-2 sm:rounded-2xl'>
				{advantages.map((item) => (
					<li key={item.title} className='flex gap-4 bg-dark py-5 sm:block sm:p-7 md:p-9'>
						<span className='flex h-10 w-10 shrink-0 items-center sm:h-11 sm:w-11 justify-center rounded-xl bg-primary-purple/20 text-primary-purple-light'>
							<Icon icon={item.icon} className='h-6 w-6' />
						</span>
						<div>
							<h3 className='text-lg font-bold sm:mt-6 sm:text-xl'>{item.title}</h3>
							<p className='mt-1 text-sm leading-relaxed text-gray-400 sm:mt-2 sm:text-base'>
								{item.description}
							</p>
						</div>
					</li>
				))}
			</ul>
		</div>
	</section>
);

export default Advantages;
