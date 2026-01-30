export async function generateMetadata({ params }: { params: { id: string } }) {
	console.log("generateMetadata - Starting for ID:", params.id);
	const baseUrl = process.env.BASE_URL;

	try {
		const product = await fetch(
			`${baseUrl}/api/products/${decodeURIComponent(params.id)}`
		).then(res => {
			if (!res.ok) {
				return Promise.reject(`API request failed with status ${res.status}`);
			}
			return res.json();
		});

		const generalKeywords = [
			"Natural Skincare Products",
			"Herbal Beauty Products",
			"Organic Skincare",
			"Eco-Friendly Cosmetics",
			"Paraben Free Skincare",
			"Natural Ingredients",
			"Chemical Free Skincare",
			"Cruelty Free Products",
			"Ayurvedic Skincare",
			"Best Skincare Routine",
			"Skincare for Sensitive Skin",
			"Vegan Skincare",
			"Natural Face Care",
			"Herbal Face Care",
			"Glowing Skin Products",
			"Natural Beauty Solutions",
			"Clean Beauty Products",
			"Holistic Skincare",
			"Organic Skin Treatment",
			"Best Natural Products for Face",
		];

		const keywordMap: Record<string, string[]> = {
			"charcoal": [
				"Best Charcoal Face Wash",
				"Natural Charcoal Face Wash",
				"Charcoal Face Wash for Acne",
				"Herbal Charcoal Face Wash",
				"Men’s Charcoal Face Wash",
				"Blackhead Removal Charcoal Facewash",
				"Natural Charcoal Face Cleanser",
				"Charcoal Scrub for Face",
				"Charcoal Face Wash for Blackheads",
				"Charcoal Exfoliating Face Wash",
				"Activated Charcoal Cleanser",
			],
			"serum": [
				"Vitamin C Serum",
				"Hyaluronic Acid Serum",
				"Glowing Skin Serum",
				"Dark Spot Corrector",
				"Anti-Aging Face Serum",
				"Hydrating Face Serum",
				"Brightening Serum",
				"Niacinamide Serum",
				"Retinol Serum",
			],
			"moisturizer": [
				"Best Moisturizer for Oily Skin",
				"Ceramide Moisturizer",
				"Oil-Free Moisturizer",
				"Daily Hydrating Cream",
				"Moisturizer for Dry Skin",
				"Face Cream for Winter",
			],
			"cleanser": [
				"Natural Face Cleanser",
				"Organic Face Wash",
				"Gentle Face Cleanser",
				"Deep Cleansing Face Wash",
				"Foaming Face Wash",
				"Face Cleanser for Sensitive Skin",
			],
			"face pack": [
				"Best Herbal Face Pack",
				"Natural Face Mask",
				"Face Pack for Glowing Skin",
				"Anti-Acne Face Pack",
				"Charcoal Face Pack",
				"Multani Mitti Face Pack",
				"Ubtan Face Pack",
				"Clay Face Mask",
				"Skin Brightening Face Pack",
			],
			"soap": [
				"Herbal Bath Soap",
				"Natural Handmade Soap",
				"Organic Soap for Sensitive Skin",
				"Glycerin Soap",
				"Neem Soap for Acne",
				"Charcoal Soap Bar",
				"Turmeric Soap for Skin",
				"Skin Whitening Soap",
			],
			"oil": [
				"Organic Hair Oil",
				"Herbal Body Oil",
				"Ayurvedic Massage Oil",
				"Coconut Oil for Skin",
				"Natural Face Oil",
				"Essential Oils for Skin Care",
				"Anti-Dandruff Hair Oil",
				"Almond Oil for Face",
				"Skin Glow Oil",
			],
		};

		const productKeywords: string[] = [];

		const attributes = [
			product?.productName?.toLowerCase(),
			...(product?.category || []),
			...(product?.ingredients || []),
		].join(" ");

		for (const [key, keywords] of Object.entries(keywordMap)) {
			if (attributes.includes(key)) {
				productKeywords.push(...keywords);
			}
		}

		const brief = [
			product?.productName,
			...(product?.ingredients || []),
			...(product?.category || []),
			...(product?.materialTypeFree || []),
			`Best for ${product?.skinType}`,
			`${product?.genderTarget} Skincare`,
			product?.bestSeller && "Bestseller",
			product?.recyclable && "Recyclable Packaging",
			...productKeywords,
			...generalKeywords,
		].filter(Boolean);

		const descriptionExtras = [
			"Crafted with herbal and natural ingredients for healthy skin.",
			"Explore organic skincare solutions that are cruelty-free and eco-conscious.",
			"Perfect for all skin types, from oily to sensitive.",
		];

		const metadata = {
			keywords: brief,
			title: `${product?.productName} | Natural & Organic Skincare | Herbs Magic`,
			description: `${product?.description || ''} ${descriptionExtras.join(' ')}`.trim(),
			openGraph: {
				images: product?.image?.imageData,
				title: `${product?.productName} | Natural & Organic Skincare | Herbs Magic`,
				description: `${product?.description || ''} ${descriptionExtras.join(' ')}`.trim(),
				url: 'https://theherbsmagic.com/',
				siteName: 'Herbs Magic',
				type: 'website',
			},
		};
		return metadata;

	} catch (error) {
		return {
			title: 'Error Loading Product',
			description: 'Error fetching product details',
		};
	}
}

const ProductLayout = ({ children }: { children: React.ReactNode }) => {
	return <>{children}</>;
};

export default ProductLayout;
