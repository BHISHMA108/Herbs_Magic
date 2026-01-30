import { Rating } from '@mui/material';
import React, { useMemo } from 'react';
import RateProductButton from './RateProductButton';

interface Reviewtype {
  stars: number; // Assuming this represents the rating (1 to 5 stars)
}

interface AddReviewProps {
  id: string;
  productId: string;
  avgReview: number;
  noOfReviews: number;
  reviews: Reviewtype[]; // Pass reviews array dynamically
  refetch: () => void;
  productRefetch: () => void;
}

const AddReview: React.FC<AddReviewProps> = ({
  id,
  productId,
  avgReview,
  noOfReviews,
  reviews,
  refetch,
  productRefetch,
}) => {
  // Calculate ratings dynamically
  const ratings = useMemo(() => {
    const counts: { [key: number]: number } = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    reviews.forEach((review) => {
      if (review.stars >= 1 && review.stars <= 5) {
        counts[review.stars] += 1;
      }
    });
    return counts;
  }, [reviews]);

  // Calculate percentage for each rating
  const calculatePercentage = (count: number) => {
    return noOfReviews > 0 ? (count / noOfReviews) * 100 : 0;
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
  {/* Average Rating */}
  <div className="text-[36px] font-bold text-gray-900">{avgReview.toFixed(1)} ⭐</div>
  <div className="text-[16px] text-gray-500">
    Based on {noOfReviews} {noOfReviews > 1 ? 'reviews' : 'review'}
  </div>

  {/* Dynamic Rating Bars */}
  <div className="w-full sm:max-w-[300px]">
    {[5, 4, 3, 2, 1].map((star) => (
      <div key={star} className="flex items-center gap-2 mb-2">
        <div className="flex items-center w-12">
          <span className="text-sm text-gray-700">{star}</span>
          <span className="text-yellow-500 ml-1">⭐</span>
        </div>
        <div className="flex-1 bg-gray-200 rounded-full h-2 relative">
          <div
            className="bg-[#003334] h-full rounded-full"
            style={{ width: `${calculatePercentage(ratings[star])}%` }}
          />
        </div>
        <span className="text-sm text-gray-500">{ratings[star]}</span>
      </div>
    ))}
  </div>

  {/* Rate Product Button */}
  <RateProductButton
    id={id}
    productId={productId}
    refetch={refetch}
    productRefetch={productRefetch}
  />
</div>

  );
};

export default AddReview;
