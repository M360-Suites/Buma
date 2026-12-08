import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/layouts/Header";
import Footer from "@/layouts/Footer";
import ClarityScript from "@/components/Clarity";
import { CartProvider } from "@/components/cart/CartProvider";
import CrmCapture from "@/components/CrmCapture";
import { Toaster } from "sonner";
import AnalyticsScript from "@/components/Analytics";

const googleSans = Google_Sans({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-google-sans",
	adjustFontFallback: false,
});

const SITE_URL = "https://www.mybuma.com";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: "Buma | Africa's No.1 Media Buying Marketplace",
	description:
		"Seamlessly search, book, and manage advertising spaces across Africa. From Billboards (OOH) to Radio, TV, PR, and Influencer marketing — Buma connects brands with premium ad slots at the best rates.",
	icons: {
		icon: "/buma.png",
	},
	keywords: [
		"Media Buying Africa",
		"Billboard Advertising Nigeria",
		"Radio Ad Slots Lagos",
		"OOH Advertising Africa",
		"PR Distribution Nigeria",
		"Advertising Marketplace",
		"Digital Billboards Nigeria",
		"Media MarketPlace Lagos",
		"AdTech Africa",
		"Book Billboards Online",
		"TV Commercials Nigeria",
		"Influencer Marketing Nigeria",
		"Buma Media",
		"Buma",
		"My Buma",
		"Advertising Spaces Africa",
		"Gantry Advertising Lagos",
		"Best Advertising Rates Nigeria",
		"Programmatic OOH Nigeria",
		"DOOH Africa",
		"Digital PR MarketPlace Lagos",
		"Media Planning Tool",
		"Direct Media Buying",
		"Ad Inventory Africa",
	],
	openGraph: {
		title: "Buma | Africa's No.1 Media Buying Marketplace",
		description:
			"Find and book the perfect advertising spots for your brand across Africa. Real-time availability for Billboards, Radio, PR, and more.",
		url: SITE_URL,
		siteName: "Buma",
		images: [
			{
				url: "/buma.png",
				width: 800,
				height: 600,
				alt: "Buma Media Buying",
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Buma | Media Buying In Africa",
		description:
			"Connecting brands to premium advertising spaces across Africa.",
		images: ["/buma.png"],
	},
};

const websiteSchema = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: "Buma",
	url: SITE_URL,
};

// TODO: add Buma's social profile URLs to `sameAs` once confirmed.
const organizationSchema = {
	"@context": "https://schema.org",
	"@type": "Organization",
	name: "Buma",
	url: SITE_URL,
	logo: `${SITE_URL}/buma.png`,
	description:
		"Buma is a media buying marketplace for Africa. Brands search, compare and book billboards (OOH), radio, TV, PR and influencer placements in one place.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en' className={googleSans.variable}>
			<head>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(websiteSchema),
					}}
				/>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(organizationSchema),
					}}
				/>
			</head>
			<body className={`antialiased`}>
				<CartProvider>
					<Header />
					{children}
					<Footer />
				</CartProvider>
				<CrmCapture />
				<ClarityScript />
				<AnalyticsScript />
				<Toaster richColors position='top-right' />
			</body>
		</html>
	);
}
