import type { MetadataRoute } from "next";
import { getBlogPostsForSitemap } from "@/lib/blog";

const SITE_URL = "https://www.mybuma.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	// Fetch all blog posts from Sanity (optimized for sitemap)
	const blogPosts = await getBlogPostsForSitemap();

	// Create sitemap entries for blog posts
	const blogEntries: MetadataRoute.Sitemap = blogPosts.map(
		(post: { slug: { current: string }; publishedAt: string }) => ({
			url: `${SITE_URL}/blog/${post.slug.current}`,
			lastModified: new Date(post.publishedAt),
			changeFrequency: "monthly" as const,
			priority: 0.6,
		}),
	);

	// Static pages
	const staticRoutes: [
		path: string,
		changeFrequency: "weekly" | "monthly" | "yearly",
		priority: number,
	][] = [
		["", "yearly", 1],
		["/categories", "weekly", 0.9],
		["/radio", "weekly", 0.8],
		["/tv", "weekly", 0.8],
		["/pr", "weekly", 0.8],
		["/influencers", "weekly", 0.8],
		["/tutorial", "monthly", 0.6],
		["/blog", "weekly", 0.7],
		["/about", "yearly", 0.7],
		["/contact", "yearly", 0.7],
	];
	const staticPages: MetadataRoute.Sitemap = staticRoutes.map(
		([path, changeFrequency, priority]) => ({
			url: `${SITE_URL}${path}`,
			lastModified: new Date(),
			changeFrequency,
			priority,
		}),
	);

	// Combine static pages and blog entries
	return [...staticPages, ...blogEntries];
}
