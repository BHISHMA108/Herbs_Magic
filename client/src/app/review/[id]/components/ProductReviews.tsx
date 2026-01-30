import { Reviewtype } from '@/types/types';
import { Rating } from '@mui/material';
import Image from 'next/image';
import React, { useState } from 'react';
import { ImUser } from 'react-icons/im';
import { FaGreaterThan } from 'react-icons/fa';


interface ProductReviewsProps {
	reviews: Reviewtype[];
	limit?: boolean; // Optional prop to control limiting
}

const ProductReviews: React.FC<ProductReviewsProps> = ({ reviews, limit = true }) => {
	const [noOfReviews, setNoOfImages] = useState(3);

	// Decide how many reviews to display
	const displayedReviews = limit ? reviews.slice(0, noOfReviews) : reviews;

	return (
		<div className="flex flex-col gap-3 mx-2 my-3 mb-7">
			<hr className="border-[1px] border-[#B2B7B6]" />

			{displayedReviews.map((review: Reviewtype, index: number) => (
				<div className="flex gap-2 flex-col" key={index}>
					<div className="flex gap-2">
						<ImUser size={23} className="mt-[2.5px]" />
						<div className="text-[20px] text-[#24423A] font-medium line-clamp-2">
							{review.user_name || 'User'}
						</div>
					</div>
					<div className="text-[18px] text-[#24423A] font-medium line-clamp-2">
						{review.headline}
					</div>
					<div className="text-[#24423A] text-[16px] font-light line-clamp-3">
						{review.review}
					</div>

					{/* Review Images */}
					<div className="flex">
						{review.image &&
							review.image.map((image, idx) => (
								<Image
									key={idx}
									src={image}
									width={100}
									height={100}
									alt="image"
									className="px-2 rounded-[20px] object-contain"
									quality={100}
								/>
							))}
							
					</div>

					<Rating
						name="size-small"
						defaultValue={review.stars}
						precision={0.5}
						readOnly
					/>
					<hr className="border-[1px] mt-3 border-[#B2B7B6]" />
				</div>
			))}

			{/* Only show Read More button if limit is true */}
			{limit && noOfReviews < reviews.length && (
				<div
					className="flex justify-center items-center cursor-pointer text-[#24423A] font-semibold"
					onClick={() => {
						setNoOfImages(noOfReviews + 3);
					}}
				>
					Read More <FaGreaterThan className="ml-2" />
				</div>
			)}
		</div>
	);
};

export default ProductReviews;
