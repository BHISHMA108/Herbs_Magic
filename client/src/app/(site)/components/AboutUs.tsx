'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

const AboutUs = () => {
  const router = useRouter();
  return (
    <div className="bg-[#F3FAF7] py-6 px-4 md:px-6">
      <div className="max-w-8xl w-full mx-auto"> {/* Centering container */}

        {/* Grouping Div for Title and Tagline */}
        <div>
          <h2 className="text-[26px] font-bold text-[#2F2F2F] uppercase mb-4 mt-8 text-center md:text-left">
            About Us
          </h2>
          <p className="inline-block bg-[#B1DECC] mb-1 text-[#24423A] text-base rounded-lg px-4 py-2 text-center md:text-left">
            Personal Care Product Manufacturing Company Based In Mumbai
          </p>
        </div>

        {/* Content Section (Grid for Text and Image) */}
        {/* Removed negative top margins from children */}
        <div className="grid md:grid-cols-2 gap-8 items-start mt-1">
          {/* Text Section - REMOVED md:mt-[-160px] */}
          <div className="w-full text-[#24423A] font-medium text-[16px] md:text-[18px] text-left">
            <p className='md:mb-6 mt-4'>
              Herbs Magic is a natural and ayurvedic beauty products brand that provides its consumers
              with the best of nature's natural, plant-based, most nourishing, and affordable beauty products.
              Our mission is to provide chemical-free, cruelty-free, natural, and ayurvedic beauty products
              handcrafted using ethically sourced ingredients from different parts of India.
            </p>
            {/* Read More button */}
            <button
              className="flex items-center justify-center mt-4 px-6 py-3 bg-[#24423A] text-white text-sm rounded-md hover:bg-[#1B352D] mx-auto md:mx-0"
              onClick={() => router.push('/aboutUs')}
            >
              Read More <FaArrowRight className="ml-2" />
            </button>
          </div>

          {/* Image Section - REMOVED mt-[-10px] and md:mt-[-120px] */}
          <div className="flex justify-center w-full"> {/* Adjusted alignment if needed */}
            <Image
              src="/images/aboutus.png" // Ensure this path is correct
              alt="Herbs Magic Products"
              width={500}
              height={300}
              className="object-cover rounded-sm w-full max-w-[500px] md:max-w-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
