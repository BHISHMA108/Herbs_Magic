import { Reviewtype } from '@/types/types';
import { Rating } from '@mui/material';
import React from 'react';
import { ImUser } from 'react-icons/im';
import Image from 'next/image';
import ReviewImageSlider from '@/app/review/[id]/components/ReviewImageSlider';

interface ProductReviewsProps {
  reviews: Reviewtype[];
}

const ProductReviews: React.FC<ProductReviewsProps> = ({ reviews }) => {
  return (
    <div className="flex flex-col gap-6">
      {reviews.map((review, index) => {
        const displayName = review.user_name || 'Anonymous User';

        return (
          <div
            key={index}
            className="flex flex-col sm:flex-row items-start sm:gap-4 p-4 rounded-lg shadow-sm border border-gray-200"
          >
            {/* User Icon */}
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center mb-2 sm:mb-0">
              <ImUser size={20} />
            </div>

            {/* Review Content */}
            <div className="flex-1">
              {/* User Name */}
              <div className="text-lg font-medium text-gray-800">
                {displayName}
              </div>

              {/* Star Rating */}
              <Rating
                name={`review-rating-${index}`}
                value={review.stars || 0}
                precision={0.5}
                readOnly
                size="small"
              />

              {/* Headline */}
              <div className="mt-2 font-semibold text-gray-900">
                {review.headline}
              </div>

              {/* Review Text */}
              <div className="mt-1 text-gray-600 text-sm">
                {review.review}
              </div>

              {/* Images */}
              {review.image && review.image.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {/* {review.image.map((imgUrl, imgIdx) => (
                    <Image
                      key={imgIdx}
                      src={imgUrl}
                      alt={`Review image ${imgIdx + 1}`}
                      width={120}
                      height={120}
                      className="rounded-lg object-cover border border-gray-300"
                    />
                  ))} */}

                  {/* Slidable Images */}
                  {review.image?.length > 0 && (
                    <ReviewImageSlider images={review.image} />
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductReviews;
