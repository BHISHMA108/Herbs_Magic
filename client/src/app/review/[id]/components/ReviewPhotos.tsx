'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Reviewtype } from '@/types/types';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';

interface ReviewPhotosProps {
  reviews: Reviewtype[];
}

const ReviewPhotos: React.FC<ReviewPhotosProps> = ({ reviews }) => {
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  const allImages: string[] = Array.from(
    new Set(
      reviews.flatMap((review) => {
        if (Array.isArray(review.image)) return review.image;
        if (typeof review.image === 'string' && (review.image as string).trim() !== '') {
          return [review.image];
        }
        return [];
      })
    )
  );

  const [sliderRef] = useKeenSlider<HTMLDivElement>({
  breakpoints: {
    "(max-width: 768px)": {
      slides: { perView: 5, spacing: 10 },
    },
  },
  slides: { perView: 9, spacing: 10 },
});


  if (allImages.length === 0) {
    return <div className="text-center text-gray-500 py-4">No review photos available.</div>;
  }

  return (
    <>
      <div className="mt-4">
        <h2 className="text-md font-semibold mb-2 text-left">Customer Uploaded Photos</h2>
        <div ref={sliderRef} className="keen-slider">
          {allImages.map((src, index) => (
            <div
              key={index}
              className="keen-slider__slide w-[100px] aspect-square relative rounded-md overflow-hidden bg-gray-100 cursor-pointer"
              onClick={() => setExpandedImage(src)}
            >
              <Image
                src={src}
                alt={`Review photo ${index + 1}`}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          ))}
        </div>
      </div>

      {/* Modal for expanded image */}
      {expandedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={() => setExpandedImage(null)}
        >
          <div
            className="relative bg-white rounded-lg shadow-lg w-[40vw] h-[40vh] overflow-hidden p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={expandedImage}
              alt="Expanded review"
              layout="fill"
              objectFit="contain"
              className="rounded-md"
              unoptimized
            />
            <button
              onClick={() => setExpandedImage(null)}
              className="absolute top-2 right-2 text-white bg-black bg-opacity-70 rounded-full w-8 h-8 flex items-center justify-center text-xl"
              aria-label="Close"
            >
              &times;
            </button>
          </div>
        </div>
      )}

    </>
  );
};

export default ReviewPhotos;
