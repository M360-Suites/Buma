"use client";
import { button } from "@/lib/button";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import { cartCount } from "@/lib/cart";
import { headerLinks, categoryData } from "../utils/navigation";
import { logoCropped } from "../assets/index";
import Link from "next/link";
import { Icon } from "@iconify/react/dist/iconify.js";
import Image from "next/image";

type CategoryKey = keyof typeof categoryData;

const categoryHrefs = Object.values(categoryData).map((category) => category.href);

const matches = (pathname: string, href: string) =>
	href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

const CartLink = ({ count, onClick }: { count: number; onClick?: () => void }) => {
	const pathname = usePathname();
	const active = matches(pathname, "/cart");
	return (
		<Link
			href='/cart'
			onClick={onClick}
			aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
			aria-current={active ? "page" : undefined}
			className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 ${
				active ? "bg-accent-purple text-primary-purple" : "text-gray-700 hover:bg-gray-100"
			}`}
		>
			<Icon icon='mdi:cart-outline' className='h-6 w-6' />
			{count > 0 && (
				<span className='absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-purple px-1 text-[11px] font-bold text-white'>
					{count > 99 ? "99+" : count}
				</span>
			)}
		</Link>
	);
};

const Header = () => {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

	const [isDropdownOpen, setIsDropdownOpen] = useState(false);
	const [isMobileCategoryOpen, setIsMobileCategoryOpen] =
		useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);
	const pathname = usePathname();
	const { items } = useCart();
	const itemCount = cartCount(items);

	const isLinkActive = (link: { link: string; type?: string }) =>
		link.type === "dropdown"
			? categoryHrefs.some((href) => matches(pathname, href))
			: matches(pathname, link.link);

	// While the drawer is open: lock page scroll and close on Escape.
	useEffect(() => {
		if (!isMobileMenuOpen) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setIsMobileMenuOpen(false);
				setIsMobileCategoryOpen(false);
			}
		};
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", onKey);
		};
	}, [isMobileMenuOpen]);

	// Close menus after navigating.
	useEffect(() => {
		setIsDropdownOpen(false);
		setIsMobileMenuOpen(false);
		setIsMobileCategoryOpen(false);
	}, [pathname]);

	const toggleMobileMenu = () => {
		setIsMobileMenuOpen(!isMobileMenuOpen);
	};

	const closeMobileMenu = () => {
		setIsMobileMenuOpen(false);
		setIsMobileCategoryOpen(false);
	};

	// Close dropdown when clicking outside
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setIsDropdownOpen(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	return (
		<>
		<header className='sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-md'>
			<div className='relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:h-[72px] lg:px-6'>
				{/* Logo */}
				<div className='flex-shrink-0'>
					<Link href='/' onClick={closeMobileMenu}>
						<Image
							className='h-9 w-auto lg:h-10'
							src={logoCropped}
							alt='BUMA home'
							priority
						/>
					</Link>
				</div>

				{/* Desktop Navigation */}
				<nav className='hidden lg:flex' ref={dropdownRef}>
					<ul className='flex items-center gap-1'>
						{headerLinks.map((link, index) => (
							<li key={index} className='group'>
								{link.type === "dropdown" ? (
									<div
										className='relative'
										onMouseEnter={() => setIsDropdownOpen(true)}
										onMouseLeave={() => setIsDropdownOpen(false)}
									>
										<button
											aria-expanded={isDropdownOpen}
											className={`relative after:absolute after:inset-x-3 after:-bottom-[3px] after:h-0.5 after:rounded-full after:bg-primary-purple after:transition-transform after:duration-300 flex items-center gap-1 px-3 py-2 text-[15px] font-medium transition-colors duration-200 ${isLinkActive(link) ? "text-primary-purple after:scale-x-100" : isDropdownOpen ? "text-gray-950 after:scale-x-0" : "text-gray-600 after:scale-x-0 hover:text-gray-950"}`}
											onClick={() =>
												setIsDropdownOpen(!isDropdownOpen)
											}
										>
											{link.title}
											<Icon
												icon='mdi:chevron-down'
												className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
											/>
										</button>

										{/* Simple Dropdown Menu */}
										<div
											className={`absolute top-full left-0 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-200 origin-top z-50 ${
												isDropdownOpen
													? "opacity-100 scale-100 visible translate-y-0"
													: "opacity-0 scale-95 invisible -translate-y-2"
											}`}
										>
											<div className='space-y-0.5 p-2'>
												{(
													Object.keys(categoryData) as CategoryKey[]
												).map((category) => {
													const info = categoryData[category];
													const href = info.comingSoon ? "#" : info.href;
													const active = !info.comingSoon && matches(pathname, info.href);

													return (
														<Link
															key={category}
															href={href}
															aria-current={active ? "page" : undefined}
															className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 group/item transition-colors ${active ? "bg-accent-purple" : "hover:bg-gray-50"} ${info.comingSoon ? "cursor-not-allowed opacity-70" : ""}`}
														>
															<div className='flex flex-col'>
																<span className='flex items-center gap-2'>
																	<Icon
																		icon={info.icon}
																		className={`h-4 w-4 ${info.comingSoon ? "text-gray-400" : "text-primary-purple"}`}
																	/>
																	<span
																		className={`text-sm font-medium ${info.comingSoon ? "text-gray-500" : active ? "text-primary-purple" : "text-gray-700 group-hover/item:text-primary-purple"}`}
																	>
																		{info.title}
																	</span>
																</span>
																<span className='mt-0.5 pl-6 text-xs text-gray-500 line-clamp-1'>
																	{info.description}
																</span>
															</div>
															{info.comingSoon && (
																<span className='text-[10px] uppercase font-bold bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded'>
																	Soon
																</span>
															)}
														</Link>
													);
												})}
											</div>
										</div>
									</div>
								) : (
									<Link
										href={link.link}
										aria-current={isLinkActive(link) ? "page" : undefined}
										className={`relative after:absolute after:inset-x-3 after:-bottom-[3px] after:h-0.5 after:rounded-full after:bg-primary-purple after:transition-transform after:duration-300 block px-3 py-2 text-[15px] font-medium transition-colors duration-200 ${
											isLinkActive(link)
												? "text-primary-purple after:scale-x-100"
												: "text-gray-600 after:scale-x-0 hover:text-gray-950"
										}`}
									>
										{link.title}
									</Link>
								)}
							</li>
						))}
					</ul>
				</nav>

				{/* Desktop CTA Button */}
				<div className='hidden items-center gap-3 lg:flex'>
					<CartLink count={itemCount} />
					<Link
						href='/contact'
						className={button({ variant: "primary", size: "md" })}
					>
						Book Consultation
					</Link>
				</div>

				{/* Mobile: cart + menu button */}
				<div className='flex items-center gap-1 lg:hidden'>
				<CartLink count={itemCount} />
				<button
					className='lg:hidden p-2 -mr-2 rounded-md hover:bg-gray-100 transition-colors duration-200 text-gray-600'
					onClick={toggleMobileMenu}
					aria-label='Toggle mobile menu'
					aria-expanded={isMobileMenuOpen}
				>
					<Icon
						icon={isMobileMenuOpen ? "mdi:close" : "mdi:menu"}
						className='w-7 h-7'
					/>
				</button>
				</div>
			</div>

		</header>

			{/* Overlay + drawer live outside <header>: its backdrop-filter would
			    otherwise become the containing block for these fixed elements. */}
			<div
				className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden z-40 ${
					isMobileMenuOpen
						? "opacity-100 pointer-events-auto"
						: "opacity-0 pointer-events-none"
				}`}
				onClick={closeMobileMenu}
			/>

			{/* Mobile Menu */}
			<div
				className={`lg:hidden fixed top-0 right-0 h-full w-[300px] bg-white shadow-2xl transform transition-transform duration-300 ease-out z-50 overflow-y-auto ${
					isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
				}`}
			>
				<div className='flex flex-col min-h-full pb-6'>
					{/* Mobile Menu Header */}
					<div className='flex items-center justify-between p-5 border-b border-gray-100 sticky top-0 bg-white z-10'>
						<span className='font-bold text-lg text-gray-900'>
							Menu
						</span>
						<button
							onClick={closeMobileMenu}
							className='p-2 rounded-full hover:bg-gray-100 transition-colors duration-200'
							aria-label='Close mobile menu'
						>
							<Icon
								icon='mdi:close'
								className='w-5 h-5 text-gray-500'
							/>
						</button>
					</div>

					{/* Mobile Navigation Links */}
					<nav className='flex-1 px-2 pt-4'>
						<ul className='space-y-1'>
							{headerLinks.map((link, index) => (
								<li key={index}>
									{link.type === "dropdown" ? (
										<div>
											<button
												onClick={() =>
													setIsMobileCategoryOpen(
														!isMobileCategoryOpen,
													)
												}
												aria-expanded={isMobileCategoryOpen}
												className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium transition-colors ${
													isLinkActive(link)
														? "text-primary-purple"
														: "text-gray-700 hover:bg-gray-50"
												}`}
											>
												{link.title}
												<Icon
													icon='mdi:chevron-down'
													className={`w-5 h-5 transition-transform duration-200 ${isMobileCategoryOpen ? "rotate-180" : ""}`}
												/>
											</button>

											{/* Mobile Accordion Content */}
											<div
												className={`overflow-hidden transition-all duration-300 ease-in-out ${
													isMobileCategoryOpen
														? "max-h-[800px] opacity-100"
														: "max-h-0 opacity-0"
												}`}
											>
												<div className='bg-gray-50/50 rounded-lg mx-2 my-1 p-2 space-y-1'>
													{(
														Object.keys(categoryData) as CategoryKey[]
													).map((cat) => {
														const info = categoryData[cat];
														const href = info.comingSoon ? "#" : info.href;
														const active = !info.comingSoon && matches(pathname, info.href);

														return (
															<Link
																key={cat}
																href={href}
																onClick={closeMobileMenu}
																aria-current={active ? "page" : undefined}
																className={`w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-md ${
																	info.comingSoon
																		? "text-gray-400 cursor-not-allowed"
																		: active
																			? "bg-white text-primary-purple shadow-sm"
																			: "text-gray-600 hover:bg-white hover:text-primary-purple hover:shadow-sm"
																}`}
															>
																<span className='flex items-center gap-2'>
																	<Icon
																		icon={info.icon}
																		className='h-4 w-4 text-primary-purple'
																	/>
																	{info.title}
																</span>
																{info.comingSoon && (
																	<span className='text-[10px] uppercase font-bold bg-gray-200 text-gray-500 px-1.5 py-0.5 rounded'>
																		Soon
																	</span>
																)}
															</Link>
														);
													})}
												</div>
											</div>
										</div>
									) : (
										<Link
											href={link.link}
											onClick={closeMobileMenu}
											aria-current={isLinkActive(link) ? "page" : undefined}
											className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors ${
												isLinkActive(link)
													? "border-l-2 border-primary-purple text-primary-purple"
													: "text-gray-700 hover:bg-gray-50"
											}`}
										>
											{link.title}
										</Link>
									)}
								</li>
							))}
						</ul>
					</nav>

					{/* Mobile CTA Button */}
					<div className='p-4 mt-auto border-t border-gray-100'>
						<Link href='/contact'>
							<button
								className={button({ variant: "primary", size: "lg", className: "w-full" })}
								onClick={closeMobileMenu}
							>
								Book Consultation
							</button>
						</Link>
					</div>
				</div>
			</div>
		</>
	);
};

export default Header;
