import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";

/**
 * Buma uses two separate Sanity projects:
 * - media inventory (billboards, radio, TV, PR, influencers)
 * - blog content
 */
export const mediaClient = createClient({
	projectId: "xp7mmpyd",
	dataset: "production",
	apiVersion: "2025-09-21",
	useCdn: false,
});

export const blogClient = createClient({
	projectId: "28xmzroq",
	dataset: "production",
	apiVersion: "2023-05-03",
	// useCdn: false ensures freshly published content is always returned live
	useCdn: false,
});

const builder = imageUrlBuilder(blogClient);
export const urlFor = (source: SanityImageSource) =>
	builder.image(source).auto("format");
