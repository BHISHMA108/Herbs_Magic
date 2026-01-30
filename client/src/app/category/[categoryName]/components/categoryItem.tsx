// app\category\[categoryName]\components\categoryItem.tsx
import React, { memo } from "react";
import AddToCartButton from "@/components/AddToCartButton";
import LikeButton from "@/components/LikeButton";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { CategoryItemtype, Producttype } from "@/types/types"; // Assuming CategoryItemtype exists elsewhere or is derived
import { useQuery } from "react-query";
import axios from "axios";

// Define the props expected by the CategoryItemMain component
interface CategoryItemProps {
	categoryItem: { // Data for the specific item being displayed
		_id: string;
		productID: string;
		productName: string;
		sellingPrice: number;
		productDomain?: { // Optional product domain details
			name: string;
		};
		image?: { // Optional image details
			imageData: string;
		};
	};
	refetch: () => void; // Function to refetch data (likely from parent)
	isFetching: boolean; // Boolean indicating if data is currently being fetched
	colorkey: number; // A key potentially used for styling or logic (currently unused in snippet)
}

/**
 * Renders a single product item within a category listing.
 * Uses React.memo for performance optimization, preventing unnecessary re-renders
 * if props haven't changed.
 */
const CategoryItemMain: React.FC<CategoryItemProps> = memo(
	({ categoryItem, refetch, isFetching, colorkey }) => {
		// Hook to handle client-side navigation
		const router = useRouter();

		// Fetch detailed product data using react-query based on productID
		// This query runs when the component mounts and doesn't cache results (cacheTime: 0)
		const { data: product } = useQuery<Producttype>(
			["product", categoryItem.productID], // Query key: identifies this specific query
			async () => {
				// API call to fetch product details
				const res = await axios.get(`/api/products/${ categoryItem.productID }`);
				return res.data;
			},
			{
				refetchOnMount: true, // Ensures data is fresh on component mount
				cacheTime: 0, // Disables caching for this specific query
			}
		);

		// Calculates the discount percentage based on selling price and an assumed original price markup (25%)
		const calculateDiscount = () => {
			const originalPrice = categoryItem.sellingPrice * 1.25; // Assume original price is 25% higher
			return Math.round(
				((originalPrice - categoryItem.sellingPrice) / originalPrice) * 100
			);
		};

		// Main component structure
		return (
			<div
				className="rounded-xl border border-gray-100 p-2 md:p-4 shadow-md transition-shadow hover:shadow-xl flex flex-col h-[332px] md:h-[400px] max-w-[270px]" // Container for the category item card
			>
				{/* Like button positioned at the top right */}
				<LikeButton id={categoryItem._id} productID={categoryItem.productID} className="flex justify-end"/>

				{/* Image Section: Displays product image, clickable to navigate to product details page */}
				<div
					className="relative w-full h-[150px] md:h-[200px] mb-3 cursor-pointer"
					onClick={() => router.push(`/${categoryItem.productID}`)} // Navigate on click
				>
					<Image
						src={
							categoryItem.image?.imageData ||
							"/images/sample-product-image.png" // Fallback image
						}
						alt={categoryItem.productName || "Product Image"} // Image alt text
						fill // Makes the image fill the container div
						className="object-contain rounded-lg" // Ensures the image fits without distortion
					/>
				</div>

				{/* Details Section: Contains text info and action buttons */}
				<div className="flex flex-col flex-grow justify-between ">

					{/* Product Name: Clickable, navigates to product details page */}
					<div
						className="cursor-pointer text-[14px] font-medium text-gray-900 line-clamp-2 mb-1" // Limits name to 2 lines
						onClick={() => router.push(`/${categoryItem.productID}`)} // Navigate on click
					>
						{categoryItem.productName}
					</div>

					{/* Product Domain/Category */}
					<div className="text-sm text-gray-500 mb-1">
						{categoryItem.productDomain?.name || "Category"} {/* Displays domain name or 'Category' as fallback */}
					</div>

					{/* Pricing Section: Displays selling price, original price (strikethrough), and discount */}
					<div className="flex items-center gap-1 md:gap-2">
						<div className="text-[16px] font-bold text-gray-900">
							₹{categoryItem.sellingPrice} {/* Current selling price */}
						</div>
						<div className="text-[14px] text-gray-500 line-through">
							₹{Math.round(categoryItem.sellingPrice * 1.25)} {/* Calculated original price */}
						</div>
						<div className="text-[14px] text-[#D04646]">
							Saves {calculateDiscount()}% {/* Calculated discount percentage */}
						</div>
					</div>

					{/* Action Buttons Section */}
					<div className="flex mt-2 gap-2">
						{/* Add to Cart Button */}
						<AddToCartButton
							id={categoryItem._id}
							productID={categoryItem.productID}
							newVersion={true} // Prop indicating a specific style/version of the button
						/>
						{/* Potential alternative placement for LikeButton (currently commented out) */}
						{/* <LikeButton
              id={categoryItem._id}
              productID={categoryItem.productID}
              extraFunc={refetch} // Could trigger parent refetch on like/unlike
              isRefetching={isFetching} // Could potentially disable button while refetching
            /> */}
					</div>
				</div>
			</div>
		);
	}
);

// Set display name for the component, useful for debugging in React DevTools
CategoryItemMain.displayName = 'CategoryItemMain';

// Export the component for use in other parts of the application
export default CategoryItemMain;