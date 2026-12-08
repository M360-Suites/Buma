import { blogClient as client } from "@/lib/sanity";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";

// Define types for better TypeScript support
export interface Author {
	_id: string;
	name: string;
	image?: SanityImageSource;
	bio?: string;
}

export interface Category {
	_id: string;
	title: string;
}

export interface BlogPost {
	_id: string;
	title: string;
	slug: {
		current: string;
	};
	author?: Author;
	mainImage?: SanityImageSource;
	categories?: Category[];
	publishedAt: string;
	body: any[];
	estimatedReadingTime: number;
	views?: number;
	reactions?: number;
}

// Query functions with proper typing
export const getBlogPosts = async (
	limit = 10,
	offset = 0,
): Promise<BlogPost[]> => {
	const query = `*[_type == "post"] | order(publishedAt desc) [${offset}...${
		offset + limit
	}] {
    _id,
    title,
    slug,
    author->{
      _id,
      name,
      image
    },
    mainImage,
    categories[]->{
      _id,
      title
    },
    publishedAt,
    body[0...2],
    "estimatedReadingTime": round(length(pt::text(body)) / 5 / 180 ),
    views,
    reactions
  }`;

	return await client.fetch(query);
};

export const getBlogPost = async (
	slug: string,
): Promise<BlogPost | null> => {
	const query = `*[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    author->{
      _id,
      name,
      image,
      bio
    },
    mainImage,
    categories[]->{
      _id,
      title
    },
    publishedAt,
    body,
    "estimatedReadingTime": round(length(pt::text(body)) / 5 / 180 ),
    views,
    reactions
  }`;

	return await client.fetch(query, { slug });
};

export const getRelatedPosts = async (
	categories: Category[],
	currentPostId: string,
	limit = 3,
): Promise<BlogPost[]> => {
	const query = `*[_type == "post" && _id != $currentPostId && count((categories[]._ref)[@ in $categories]) > 0] | order(publishedAt desc) [0...${limit}] {
    _id,
    title,
    slug,
    author->{
      _id,
      name
    },
    mainImage,
    publishedAt,
    "estimatedReadingTime": round(length(pt::text(body)) / 5 / 180 )
  }`;

	return await client.fetch(query, {
		categories: categories?.map((cat) => cat._id) || [],
		currentPostId,
	});
};

export const searchPosts = async (
	searchTerm: string,
): Promise<BlogPost[]> => {
	const query = `*[_type == "post" && (title match $searchTerm || pt::text(body) match $searchTerm)] | order(publishedAt desc) {
    _id,
    title,
    slug,
    author->{
      _id,
      name
    },
    mainImage,
    publishedAt,
    "estimatedReadingTime": round(length(pt::text(body)) / 5 / 180 )
  }`;

	return await client.fetch(query, { searchTerm: `*${searchTerm}*` });
};

export const getCategories = async (): Promise<Category[]> => {
	const query = `*[_type == "category"] | order(title asc) {
    _id,
    title
  }`;

	return await client.fetch(query);
};

export const getBlogPostsForSitemap = async () => {
	const query = `*[_type == "post"] | order(publishedAt desc) {
    slug,
    publishedAt
  }`;
	try {
		return await client.fetch(query);
	} catch (error) {
		console.error("Failed to fetch blog posts for sitemap:", error);
		return [];
	}
};

export { urlFor } from "@/lib/sanity";
