// The logo links home, so the navbar has no "Home" item.
export const headerLinks = [
	{
		title: "About",
		link: "/about",
	},
	{
		title: "Categories",
		link: "/categories",
		type: "dropdown",
	},
	{
		title: "Blog",
		link: "/blog",
	},
	{
		title: "Contact Us",
		link: "/contact",
	},
];


export const categoryData = {
	OOH: {
		title: "Out of Home (OOH)",
		href: "/categories",
		icon: "mdi:billboard",
		comingSoon: false,
		description:
			"Billboards, gantries, LEDs, wall panels and other outdoor advertising spaces.",
	},
	Radio: {
		title: "Radio Stations",
		href: "/radio",
		icon: "mdi:radio-tower",
		comingSoon: false,
		description: "Reach your audience through popular radio stations.",
	},
	TV: {
		title: "TV Stations",
		href: "/tv",
		icon: "mdi:television-classic",
		comingSoon: false,
		description: "Television advertising across national, regional and commercial channels.",
	},
	PRMedia: {
		title: "PR x Media",
		href: "/pr",
		icon: "mdi:newspaper-variant-outline",
		comingSoon: false,
		description: "Top PR agencies, newspapers, print, digital news outlets and wire placements.",
	},
	"Influencer Marketing": {
		title: "Influencer Marketing",
		href: "/influencers",
		icon: "mdi:account-star",
		comingSoon: false,
		description: "Connect with top creators and influencers to promote your brand.",
	},
};
