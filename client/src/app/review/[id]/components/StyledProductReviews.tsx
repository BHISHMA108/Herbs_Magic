'use client';

import { Reviewtype } from '@/types/types';
import { Rating } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { ImUser } from 'react-icons/im';
import { FaArrowCircleDown } from 'react-icons/fa';
import ReviewImageSlider from './ReviewImageSlider';

interface ProductReviewsProps {
  reviews: Reviewtype[];
}

const StyledProductReviews: React.FC<ProductReviewsProps> = ({ reviews }) => {
  const [noOfReviews, setNoOfImages] = useState(3);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const visibleReviews = isMobile ? reviews : reviews.slice(0, noOfReviews);

  return (
    <div className="flex flex-col gap-5 mx-2 my-3 mb-7">
      <hr className="border-[1px] border-[#9d9e9e]" />

      {visibleReviews.map((review, index) => (
        <div
          key={index}
          className="flex flex-col gap-3 p-4 rounded-xl bg-white border border-[#e0e0e0] shadow-[0_2px_6px_rgba(0,0,0,0.1)] transition-all duration-300"
        >
          <div className="flex items-center gap-3">
            <ImUser size={23} className="text-[#24423A]" />
            <div className="flex w-full justify-between items-center">
              <div className="text-lg font-semibold text-[#24423A]">
                {review.user_name || 'User'}
              </div>
              <Rating
                name="size-small"
                defaultValue={review.stars}
                precision={0.5}
                readOnly
              />
            </div>
          </div>

          <div className="text-[18px] font-semibold text-[#24423A]">
            {review.headline}
          </div>

          <div className="text-[15px] text-[#24423A] font-light">
            {review.review}
          </div>

          {/* Slidable Images */}
          {review.image?.length > 0 && (
            <div className="overflow-x-auto">
              <ReviewImageSlider images={review.image} />
            </div>
          )}
        </div>
      ))}

      {!isMobile && noOfReviews < reviews.length && (
        <div
          className="flex justify-center items-center text-[16px] font-semibold mt-2 cursor-pointer hover:underline text-[#24423A]"
          onClick={() => setNoOfImages(noOfReviews + 3)}
        >
          Show More <FaArrowCircleDown className="ml-2 text-sm" />
        </div>
      )}
    </div>
  );
};

export default StyledProductReviews;
