"use client";

import { button } from "@/lib/button";
import { hero1, hero2, hero3, hero4, hero5 } from "@/assets";
import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import RotatingWords from "@/components/home/RotatingWords";

const slides = [
	{ text: "Radio Stations", image: hero4 },
	{ text: "TV Channels", image: hero5 },
	{ text: "PR & News Media", image: hero3 },
	{ text: "Billboards", image: hero1 },
	{ text: "Influencers", image: hero2 },
];
const words = slides.map((slide) => slide.text);

const Hero = () => {
	const [current, setCurrent] = useState(0);
	// Bumped when a dot is clicked so RotatingWords restarts on that word.
	const [jump, setJump] = useState({ key: 0, index: 0 });
	const handleChange = useCallback((index: number) => setCurrent(index), []);

	const goTo = (index: number) => {
		setCurrent(index);
		setJump((prev) => ({ key: prev.key + 1, index }));
	};

	// The hero fills the screen below the sticky navbar (64px mobile, 72px desktop);
	// dvh follows mobile browser toolbars as they show and hide.
	return (
		<section className='relative isolate flex h-[calc(100dvh-4rem)] min-h-[560px] w-full items-end overflow-hidden lg:h-[calc(100dvh-4.5rem)]'>
			{slides.map((slide, index) => (
				<div
					key={slide.text}
					className={`absolute inset-0 -z-20 transition-opacity duration-1000 ease-in-out ${
						index === current ? "opacity-100" : "opacity-0"
					}`}
				>
					<Image
						src={slide.image}
						alt=''
						priority={index === 0}
						fill
						sizes='100vw'
						className='object-cover object-center'
						placeholder='blur'
					/>
				</div>
			))}
			<div className='absolute inset-0 -z-10 bg-black/65' />

			<div className='mx-auto w-full max-w-7xl px-6 pb-8 pt-28 md:pb-10'>
				<div className='max-w-4xl space-y-6'>
					<h1 className='text-[2.6rem] font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-[4.25rem]'>
						Book{" "}
						<RotatingWords
							key={jump.key}
							words={words}
							startIndex={jump.index}
							onChange={handleChange}
							className='text-primary-purple-light'
						/>
						<br />
						across Nigeria, in one place.
					</h1>

					<p className='max-w-xl text-base leading-relaxed text-gray-200 sm:text-lg md:text-xl'>
						Compare live rate cards for billboards, radio, TV, PR and creators. Add what you
						need to your cart and we&apos;ll confirm and book it for you.
					</p>

					{/* Mobile: two equal full-width buttons stacked; from sm up, side by side. */}
					<div className='grid grid-cols-1 gap-3 pt-2 sm:flex sm:items-center sm:gap-4'>
						<Link
							href='/categories'
							className={button({ variant: "primary", size: "lg" })}
						>
							Browse media
							<Icon icon='mdi:chevron-right' className='h-5 w-5' />
						</Link>
						<a
							href='#how-it-works'
							className={button({ variant: "outlineOnDark", size: "lg" })}
						>
							How it works
							<Icon icon='mdi:chevron-down' className='h-5 w-5' />
						</a>
					</div>

					<div className='flex items-center gap-3 pt-4'>
						{slides.map((slide, index) => (
							<button
								key={slide.text}
								type='button'
								onClick={() => goTo(index)}
								className={`h-1.5 rounded-full transition-all duration-300 ${
									index === current ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
								}`}
								aria-label={`Show ${slide.text}`}
								aria-current={index === current}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
