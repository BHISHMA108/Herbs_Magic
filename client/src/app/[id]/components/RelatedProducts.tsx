'use client';
import React from 'react';
import { useQuery } from 'react-query';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { relatedProductType } from '@/types/types';
import { Skeleton } from '@mui/material';
import { Producttype } from '@/types/types';
import Image from 'next/image';
import RelatedProductItems from './RelatedProductItems';

interface ProductProps {
  item: Producttype;
}

const RelatedProducts: React.FC<ProductProps> = ({ item }) => {
  const { data: products, isLoading } = useQuery<relatedProductType[], Error>(
    ['relatedProducts'],
    async () => {
      const res = await axios.get(`api/category/${item.productDomain.name}`);
      return res.data.reverse();
    }
  );
  
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="w-[90%] my-5 mx-auto">
        <Skeleton variant="rounded" height={140} />
      </div>
    );
  }

  return (
    <div className="mt-16">
      <div className="pl-5 text-primary text-2xl font-semibold mb-6">
        Similar Products
      </div>

      {products && (
        <div className="relative px-4">
  <div
    className="flex overflow-x-auto gap-4 scrollbar-hide"
    style={{
      scrollSnapType: 'x mandatory',
      scrollbarWidth: 'none', // Hide scrollbar for Firefox
      msOverflowStyle: 'none', // Hide scrollbar for IE/Edge
    }}
  >
    {/* Hide scrollbar for Webkit browsers */}
    <style>
      {`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}
    </style>

    {/* Map through products */}
    {products.map((product, index) => (
      <div
        key={index}
        className="w-[50%] sm:w-[40%] md:w-[30%] lg:w-[22%] xl:w-[18%] flex-shrink-0"
      >
        <RelatedProductItems item={product} colorkey={index} />
      </div>
    ))}

    {/* Explore More Section */}
    <div
      className="w-[50%] sm:w-[40%] md:w-[26%] lg:w-[18%] xl:w-[15%] flex-shrink-0 flex flex-col items-center justify-center cursor-pointer"
      onClick={() => router.push(`/category/${item.productDomain.name}`)}
    >
      <div className="flex items-center justify-center">
        <Image
          src="/images/forwardArrow.png"
          width={50}
          height={50}
          alt="arrow"
        />
      </div>
      <div className="text-center font-semibold tracking-[1.75px] text-[20px] uppercase">
        EXPLORE <br /> MORE
      </div>
    </div>
  </div>
</div>


      )}
    </div>
  );
};

export default RelatedProducts;
