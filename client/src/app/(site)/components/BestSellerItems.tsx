'use client';
import React from 'react';
import BestSellerItem from './BestSellerItem';
import { useQuery } from 'react-query';
import axios from 'axios';
import { bestSellerType } from '@/types/types';
import { Skeleton } from '@mui/material';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const BestSellerItems = () => {
  const router = useRouter();

  const { data: products, isLoading } = useQuery<bestSellerType[], Error>(
    ['bestSellers'],
    async () => {
      const res = await axios.get('/api/bestSellers/');
      return res.data;
    }
  );

  if (isLoading) {
    return (
      <div className="w-[90%] my-2 mx-auto">
        <Skeleton variant="rounded" height={140} />
      </div>
    );
  }

  return (
    <div className="mt-[10px]">
      {products && (
        <div className="relative">
          <div
            className="flex overflow-x-auto scroll-smooth p-4 pl-0 md:pl-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} // Firefox, IE/Edge
          >
            <div style={{ display: 'none' }} className="::-webkit-scrollbar" /> {/* For Webkit browsers */}
            {products.map((product, index) => (
              <div className="flex-shrink-0 w-70" key={index}>
                <BestSellerItem item={product} colorkey={index} />
              </div>
            ))}
            {/* Explore More Section */}
            <div
              className="flex-shrink-0 w-72 flex flex-col items-center justify-center cursor-pointer"
              onClick={() => router.push('/bestSellers')}
            >
              <div className="flex items-center justify-center">
                <Image src="/images/forwardArrow.png" width={50} height={50} alt="arrow" />
              </div>
              <div className="text-center font-semibold tracking-[1.75px] text-[25px] uppercase">
                EXPLORE <br /> MORE
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BestSellerItems;
