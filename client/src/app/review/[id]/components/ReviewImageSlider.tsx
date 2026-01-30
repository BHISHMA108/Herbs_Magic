'use client';

import React from 'react';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import Image from 'next/image';

interface ReviewImageSliderProps {
  images: string[];
}

const ReviewImageSlider: React.FC<ReviewImageSliderProps> = ({ images }) => {
  const [sliderRef] = useKeenSlider<HTMLDivElement>({
    breakpoints: {
      "(max-width: 768px)": {
        slides: { perView: 10, spacing: 10 },
      },
    },
    slides: { perView: 15, spacing: 15 },
  });

  return (
    <div ref={sliderRef} className="keen-slider mt-2">
      {images.map((src, idx) => (
        <div
          key={idx}
          className="keen-slider__slide aspect-square w-[20px] relative rounded-md overflow-hidden border border-[#d3e4cd] bg-gray-100"
        >
          <Image
            src={src}
            alt={`Review image ${idx + 1}`}
            fill
            className="object-cover rounded-md"
            unoptimized
          />
        </div>
      ))}
    </div>
  );
};

export default ReviewImageSlider;
