/**
 * The site's one button style (based on the home hero buttons): rounded-lg,
 * bold, solid colour change on hover. Use for every link or button that
 * should look like a button. Tabs, filter chips and toggles are not buttons.
 */
type Variant = "primary" | "outline" | "outlineOnDark" | "white" | "dark";
type Size = "lg" | "md" | "sm";

const base =
	"inline-flex items-center justify-center gap-2 rounded-lg font-bold transition-colors duration-200 disabled:cursor-not-allowed";

const sizes: Record<Size, string> = {
	lg: "px-7 py-4 text-base",
	md: "px-5 py-3 text-sm",
	sm: "px-3.5 py-2 text-xs",
};

const variants: Record<Variant, string> = {
	primary: "bg-primary-purple text-white hover:bg-primary-purple-dark disabled:bg-gray-300",
	outline:
		"border border-gray-300 bg-white text-gray-900 hover:border-gray-900 disabled:opacity-50",
	outlineOnDark: "border border-white/40 text-white hover:border-white hover:bg-white/10",
	white: "bg-white text-primary-purple hover:bg-white/90",
	dark: "bg-gray-900 text-white hover:bg-primary-purple disabled:bg-gray-300",
};

export const button = ({
	variant = "primary",
	size = "lg",
	className = "",
}: { variant?: Variant; size?: Size; className?: string } = {}) =>
	`${base} ${sizes[size]} ${variants[variant]} ${className}`.trim();
