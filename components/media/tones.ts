/**
 * Accent palettes for the media listing pages. Class names are spelled out in
 * full so Tailwind can find them at build time.
 */
export type MediaTone = "purple" | "slate" | "emerald" | "orange";

export interface ToneClasses {
	heroGradient: string;
	heroDots: string;
	heroMuted: string;
	heroSubtle: string;
	searchRing: string;
	searchIcon: string;
	eyebrow: string;
	accentText: string;
	chip: string;
	titleHover: string;
	outlineHover: string;
	solidHover: string;
	modalCta: string;
	link: string;
}

export const tones: Record<MediaTone, ToneClasses> = {
	purple: {
		heroGradient: "from-primary-purple via-purple-700 to-indigo-900",
		heroDots: "opacity-20",
		heroMuted: "text-purple-100",
		heroSubtle: "text-purple-200/70",
		searchRing: "focus:ring-purple-400/50",
		searchIcon: "text-primary-purple",
		eyebrow: "text-primary-purple",
		accentText: "text-primary-purple",
		chip: "bg-accent-purple text-primary-purple",
		titleHover: "group-hover:text-primary-purple",
		outlineHover: "hover:border-primary-purple hover:text-primary-purple",
		solidHover: "hover:bg-primary-purple hover:shadow-primary-purple/30",
		modalCta: "bg-primary-purple hover:bg-primary-purple-dark",
		link: "text-primary-purple",
	},
	slate: {
		heroGradient: "from-gray-950 via-slate-900 to-primary-purple",
		heroDots: "opacity-15",
		heroMuted: "text-purple-100",
		heroSubtle: "text-purple-200/70",
		searchRing: "focus:ring-purple-400/50",
		searchIcon: "text-primary-purple",
		eyebrow: "text-slate-600",
		accentText: "text-slate-600",
		chip: "bg-slate-100 text-slate-700",
		titleHover: "group-hover:text-slate-700",
		outlineHover: "hover:border-slate-400 hover:text-slate-700",
		solidHover: "hover:bg-slate-700 hover:shadow-slate-300/40",
		modalCta: "bg-gray-900 hover:bg-slate-700",
		link: "text-primary-purple",
	},
	emerald: {
		heroGradient: "from-emerald-900 via-emerald-700 to-teal-800",
		heroDots: "opacity-10",
		heroMuted: "text-emerald-100",
		heroSubtle: "text-emerald-200/70",
		searchRing: "focus:ring-emerald-400/50",
		searchIcon: "text-emerald-600",
		eyebrow: "text-emerald-600",
		accentText: "text-emerald-600",
		chip: "bg-emerald-50 text-emerald-700",
		titleHover: "group-hover:text-emerald-700",
		outlineHover: "hover:border-emerald-400 hover:text-emerald-700",
		solidHover: "hover:bg-emerald-700 hover:shadow-emerald-300/30",
		modalCta: "bg-emerald-600 hover:bg-emerald-700",
		link: "text-emerald-600",
	},
	orange: {
		heroGradient: "from-gray-900 via-black to-gray-800",
		heroDots: "opacity-20",
		heroMuted: "text-gray-300",
		heroSubtle: "text-gray-400",
		searchRing: "focus:ring-gray-400/50",
		searchIcon: "text-gray-900",
		eyebrow: "text-primary-purple",
		accentText: "text-orange-500",
		chip: "bg-orange-50 text-orange-600",
		titleHover: "group-hover:text-orange-500",
		outlineHover: "hover:border-orange-500 hover:text-orange-500",
		solidHover: "hover:bg-orange-500 hover:shadow-orange-500/30",
		modalCta: "bg-orange-500 hover:bg-orange-600",
		link: "text-orange-500",
	},
};
