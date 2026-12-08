import { mobil, franem, binance, scm, dewave, bitget, gpc, maybrands } from "@/assets";
import Image from "next/image";

// Heights are set per logo: some image files have a lot of built-in padding
// (Mobil, Franemm, Binance) and some are very wide (Maybrands, SCM Capital).
const logos = [
	{ src: mobil, name: "Mobil", size: "h-20 md:h-24" },
	{ src: maybrands, name: "Maybrands", size: "h-9 md:h-11" },
	{ src: franem, name: "Franemm Industries", size: "h-20 md:h-24" },
	{ src: binance, name: "Binance", size: "h-20 md:h-24" },
	{ src: scm, name: "SCM Capital", size: "h-12 md:h-14" },
	{ src: dewave, name: "De Wave", size: "h-14 md:h-16" },
	{ src: bitget, name: "Bitget", size: "h-14 md:h-16" },
	{ src: gpc, name: "GPC Energy and Logistics", size: "h-14 md:h-16" },
];

const LogoSet = ({ hidden = false }: { hidden?: boolean }) => (
	<ul className='flex shrink-0 items-center' aria-hidden={hidden || undefined}>
		{logos.map((logo) => (
			<li key={logo.name} className='shrink-0 px-7 md:px-10'>
				<Image
					src={logo.src}
					alt={hidden ? "" : logo.name}
					className={`${logo.size} w-auto max-w-none object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0`}
					height={96}
				/>
			</li>
		))}
	</ul>
);

/**
 * Logo marquee: two identical sets side by side scroll left by exactly one set's
 * width, so the loop is seamless. Pauses on hover; static for reduced motion.
 */
const Clients = () => (
	<section className='border-b border-gray-200 bg-white py-12 md:py-14'>
		<p className='px-6 text-center text-sm font-semibold uppercase tracking-widest text-gray-500'>
			Trusted by advertisers and agencies
		</p>
		<div className='marquee-mask mt-8 overflow-hidden'>
			<div className='animate-marquee flex w-max'>
				<LogoSet />
				<LogoSet hidden />
			</div>
		</div>
	</section>
);

export default Clients;
