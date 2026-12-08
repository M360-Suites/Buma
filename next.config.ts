import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
	},
	async redirects() {
		return [
			{ source: "/news", destination: "/pr", permanent: true },
			{ source: "/spaces", destination: "/categories", permanent: true },
		];
	},
};

export default nextConfig;
