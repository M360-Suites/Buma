import Link from "next/link";
import { Icon } from "@iconify/react";
import { categoryData } from "@/utils/navigation";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
	{
		title: "Media",
		links: Object.values(categoryData).map((category) => ({
			label: category.title,
			href: category.href,
		})),
	},
	{
		title: "Company",
		links: [
			{ label: "Home", href: "/" },
			{ label: "About", href: "/about" },
			{ label: "Blog", href: "/blog" },
			{ label: "Contact", href: "/contact" },
		],
	},
	{
		title: "Support",
		links: [
			{ label: "How it works", href: "/tutorial" },
			{ label: "Your cart", href: "/cart" },
			{ label: "Book a consultation", href: "/contact" },
		],
	},
];

const contacts = [
	{ icon: "mdi:email-outline", label: "business@mybuma.com", href: "mailto:business@mybuma.com" },
	{ icon: "mdi:phone-outline", label: "+234 704 092 5563", href: "tel:+2347040925563" },
	{ icon: "mdi:map-marker-outline", label: "Lagos, Nigeria" },
];

const Footer = () => (
	<footer className='overflow-hidden border-t border-white/10 bg-dark px-6 pt-16 text-white md:pt-20'>
		<div className='mx-auto max-w-7xl'>
			<div className='grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_2fr] lg:gap-16'>
				{/* Brand + contact */}
				<div>
					<p className='max-w-sm text-2xl font-bold leading-snug tracking-tight md:text-3xl'>
						Africa&apos;s media buying marketplace.
					</p>
					<p className='mt-4 max-w-sm text-sm leading-relaxed text-gray-400'>
						Billboards, radio, TV, PR and influencers with live rate cards, in one place.
						Pick what you need and we book it for you.
					</p>
					<ul className='mt-8 space-y-3 text-sm'>
						{contacts.map((contact) => (
							<li key={contact.label} className='flex items-center gap-3 text-gray-300'>
								<Icon icon={contact.icon} className='h-5 w-5 shrink-0 text-gray-500' />
								{contact.href ? (
									<a href={contact.href} className='transition-colors hover:text-white'>
										{contact.label}
									</a>
								) : (
									contact.label
								)}
							</li>
						))}
					</ul>
				</div>

				{/* Link columns */}
				<nav aria-label='Footer' className='grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3'>
					{columns.map((column) => (
						<div key={column.title}>
							<h3 className='text-xs font-semibold uppercase tracking-widest text-gray-500'>
								{column.title}
							</h3>
							<ul className='mt-5 space-y-3'>
								{column.links.map((link) => (
									<li key={link.label}>
										<Link
											href={link.href}
											className='text-sm text-gray-300 transition-colors hover:text-white'
										>
											{link.label}
										</Link>
									</li>
								))}
							</ul>
						</div>
					))}
				</nav>
			</div>

			{/* Bottom bar */}
			<div className='mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between'>
				<p>© {new Date().getFullYear()} Buma. All rights reserved.</p>
				<p>mybuma.com</p>
			</div>
		</div>

		{/* Brand wordmark: SVG text stretched to the full width at any screen size. */}
		<svg
			aria-hidden
			viewBox='0 0 1000 218'
			className='-mx-6 -mb-[3%] mt-8 block w-[calc(100%+3rem)] max-w-none select-none text-white/[0.07]'
		>
			<text
				x='0'
				y='210'
				textLength='1000'
				lengthAdjust='spacingAndGlyphs'
				fill='currentColor'
				style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 280, letterSpacing: "-0.04em" }}
			>
				BUMA
			</text>
		</svg>
	</footer>
);

export default Footer;
