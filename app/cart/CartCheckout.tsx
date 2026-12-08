"use client";

import { button } from "@/lib/button";
import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useCart } from "@/components/cart/CartProvider";
import { QuantityStepper } from "@/components/cart/AddToCartButton";
import { Avatar } from "@/components/media/parts";
import { useCrmCaptureStatus } from "@/components/CrmCapture";
import CrmFallbackNotice from "@/components/CrmFallbackNotice";
import {
	CartItem,
	cartCount,
	categoryLabels,
	formatCartSummary,
	formatMoney,
	formatTotals,
	serializeCart,
} from "@/lib/cart";

const timelines = [
	"As soon as possible",
	"Within 2 weeks",
	"Within a month",
	"In 1–3 months",
	"Just exploring",
];

const emptyForm = {
	first_name: "",
	last_name: "",
	email: "",
	phone: "",
	timeline: timelines[0],
	notes: "",
};

const inputClass =
	"w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-primary-purple focus:ring-4 focus:ring-primary-purple/10";

const Field = ({
	label,
	htmlFor,
	required,
	children,
}: {
	label: string;
	htmlFor: string;
	required?: boolean;
	children: React.ReactNode;
}) => (
	<div className='space-y-1.5'>
		<label htmlFor={htmlFor} className='text-sm font-semibold text-gray-700'>
			{label} {required && <span className='text-red-500'>*</span>}
		</label>
		{children}
	</div>
);

const groupByOutlet = (items: CartItem[]) => {
	const groups = new Map<string, CartItem[]>();
	for (const item of items) {
		const id = `${item.category}:${item.mediaId}`;
		groups.set(id, [...(groups.get(id) || []), item]);
	}
	return [...groups.values()];
};

const CartCheckout = () => {
	const { items, setQuantity, remove, clear } = useCart();
	const crmStatus = useCrmCaptureStatus();
	const [form, setForm] = useState(emptyForm);
	const [submitted, setSubmitted] = useState<{ name: string; count: number } | null>(null);

	const outlets = useMemo(() => groupByOutlet(items), [items]);
	const count = cartCount(items);

	const update = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
		setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));

	// Readable summary for the CRM: the field it always shows is `message`.
	const crmMessage = [
		`Start: ${form.timeline}`,
		...(form.notes ? [`Notes: ${form.notes}`] : []),
		"",
		formatCartSummary(items),
	].join("\n");

	// The CRM capture script reads this form (including the hidden fields)
	// before this handler runs.
	const handleSubmit = (event: FormEvent) => {
		event.preventDefault();
		if (crmStatus !== "ready" || !items.length) return;
		setSubmitted({ name: form.first_name, count });
		setForm(emptyForm);
		clear();
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	if (submitted) {
		return (
			<main className='mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 py-20 text-center'>
				<div className='mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600'>
					<Icon icon='mdi:check' className='h-10 w-10' />
				</div>
				<h1 className='text-3xl font-bold text-gray-950'>Request received</h1>
				<p className='mt-3 text-gray-600'>
					Thanks{submitted.name ? `, ${submitted.name}` : ""}. We&apos;ve got your request for{" "}
					{submitted.count} item{submitted.count === 1 ? "" : "s"}. Our team will confirm
					availability and pricing and contact you within one business day.
				</p>
				<Link
					href='/categories'
					className={button({ variant: "primary", size: "lg", className: "mt-8" })}
				>
					Keep browsing
				</Link>
			</main>
		);
	}

	if (!items.length) {
		return (
			<main className='mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 py-20 text-center'>
				<div className='mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent-purple text-primary-purple'>
					<Icon icon='mdi:cart-outline' className='h-10 w-10' />
				</div>
				<h1 className='text-3xl font-bold text-gray-950'>Your cart is empty</h1>
				<p className='mt-3 text-gray-600'>
					Browse billboards, radio, TV, PR and influencers, then add the rate-card lines you
					want to book.
				</p>
				<Link
					href='/categories'
					className={button({ variant: "primary", size: "lg", className: "mt-8" })}
				>
					Browse media
				</Link>
			</main>
		);
	}

	return (
		<main className='mx-auto w-full max-w-7xl px-6 py-12'>
			<h1 className='text-3xl font-bold text-gray-950'>Your cart</h1>
			<p className='mt-1 text-gray-500'>
				{count} item{count === 1 ? "" : "s"} · send your request and we&apos;ll confirm
				availability and final pricing.
			</p>

			<div className='mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_420px]'>
				<section aria-label='Cart items' className='space-y-4'>
					{outlets.map((lines) => {
						const first = lines[0];
						return (
							<article
								key={`${first.category}:${first.mediaId}`}
								className='rounded-2xl border border-gray-100 bg-white p-5 shadow-sm'
							>
								<header className='mb-4 flex items-center gap-3'>
									<Avatar
										src={first.image}
										alt={first.mediaName}
										size={56}
										round={first.category === "influencer"}
									/>
									<div>
										<p className='text-xs font-bold uppercase tracking-wider text-primary-purple'>
											{categoryLabels[first.category]}
										</p>
										<h2 className='font-bold text-gray-950'>{first.mediaName}</h2>
									</div>
								</header>
								<ul className='divide-y divide-gray-100'>
									{lines.map((item) => (
										<li
											key={item.key}
											className='flex flex-wrap items-center gap-x-4 gap-y-2 py-3'
										>
											<div className='min-w-0 flex-1'>
												<p className='text-sm font-semibold text-gray-800'>{item.option}</p>
												<p className='text-xs text-gray-400'>{item.group}</p>
											</div>
											<p className='w-28 text-right text-sm text-gray-500'>
												{typeof item.unitPrice === "number"
													? formatMoney(item.unitPrice, item.currency)
													: "On request"}
											</p>
											<QuantityStepper
												quantity={item.quantity}
												onChange={(quantity) => setQuantity(item.key, quantity)}
												label={`${item.mediaName} ${item.option}`}
											/>
											<p className='w-28 text-right text-sm font-bold text-gray-950'>
												{typeof item.unitPrice === "number"
													? formatMoney(item.unitPrice * item.quantity, item.currency)
													: "—"}
											</p>
											<button
												type='button'
												onClick={() => remove(item.key)}
												className='rounded-full p-1.5 text-gray-400 transition hover:bg-red-50 hover:text-red-600'
												aria-label={`Remove ${item.mediaName} ${item.option}`}
											>
												<Icon icon='mdi:close' className='h-4 w-4' />
											</button>
										</li>
									))}
								</ul>
							</article>
						);
					})}

					<div className='flex items-center justify-between rounded-2xl bg-gray-900 p-5 text-white'>
						<span className='text-sm text-gray-300'>Estimated total</span>
						<span className='text-right text-lg font-bold'>{formatTotals(items)}</span>
					</div>
					<p className='text-xs text-gray-400'>
						Prices are from current rate cards and may change. Lines marked &ldquo;On
						request&rdquo; will be quoted by our team.
					</p>
				</section>

				<aside className='h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-24'>
					<h2 className='text-xl font-bold text-gray-950'>Send booking request</h2>
					<p className='mb-6 mt-1 text-sm text-gray-500'>
						No payment now. We&apos;ll contact you to confirm.
					</p>

					<form id='checkout-form' onSubmit={handleSubmit} className='space-y-4'>
						<input type='hidden' name='tags' value='buma,cart' />
						<input type='hidden' name='message' value={crmMessage} />
						<input type='hidden' name='cart_items' value={serializeCart(items)} />
						<input type='hidden' name='cart_total' value={formatTotals(items)} />

						<div className='grid grid-cols-2 gap-3'>
							<Field label='First name' htmlFor='first_name' required>
								<input id='first_name' name='first_name' required autoComplete='given-name' className={inputClass} value={form.first_name} onChange={update} />
							</Field>
							<Field label='Last name' htmlFor='last_name' required>
								<input id='last_name' name='last_name' required autoComplete='family-name' className={inputClass} value={form.last_name} onChange={update} />
							</Field>
						</div>
						<Field label='Email' htmlFor='email' required>
							<input id='email' name='email' type='email' required autoComplete='email' className={inputClass} value={form.email} onChange={update} />
						</Field>
						<Field label='Phone number' htmlFor='phone' required>
							<input id='phone' name='phone' type='tel' required autoComplete='tel' placeholder='+234...' className={inputClass} value={form.phone} onChange={update} />
						</Field>
						<Field label='How soon do you want to start?' htmlFor='timeline' required>
							<select id='timeline' name='timeline' className={inputClass} value={form.timeline} onChange={update}>
								{timelines.map((option) => (
									<option key={option}>{option}</option>
								))}
							</select>
						</Field>
						<Field label='Anything else we should know?' htmlFor='notes'>
							<textarea
								id='notes'
								name='notes'
								rows={3}
								placeholder='Campaign goals, target locations, preferred dates...'
								className={`${inputClass} resize-none`}
								value={form.notes}
								onChange={update}
							/>
						</Field>

						{crmStatus === "error" && <CrmFallbackNotice />}

						<button
							type='submit'
							disabled={crmStatus !== "ready"}
							className={button({ variant: "primary", size: "lg", className: "w-full" })}
						>
							<Icon icon='mdi:send' className='h-5 w-5' />
							{crmStatus === "loading" ? "Loading..." : `Send request (${count} item${count === 1 ? "" : "s"})`}
						</button>
					</form>
				</aside>
			</div>
		</main>
	);
};

export default CartCheckout;
