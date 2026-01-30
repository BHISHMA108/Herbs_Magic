'use client'
import { newArrivalProduct } from '@/types/types';
import axios from 'axios';
import React from 'react'
import Carousel from 'react-multi-carousel';
import {useQuery} from 'react-query'
import NewArrivalItem from './NewArrivalItem';
import { CircularProgress, Skeleton } from '@mui/material';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import MaximizeIcon from '@mui/icons-material/Maximize';
import { current } from 'tailwindcss/colors';
import { stat } from 'fs';

const responsive = {
    superLargeDesktop: {
        // the naming can be any, depends on you.
        breakpoint: { max: 4000, min: 3000 },
        items: 4
    },
    desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 2
    },
    tablet: {
        breakpoint: { max: 1024, min: 530 },
        items: 2
    },
    mobile: {
        breakpoint: { max: 530, min: 0 },
        items: 1
    }
};
const NewArrivalItems = () => {
    const [activeSlide, setActiveSlide] = useState(0);
    const handleSlideSelect = (newIndex: any) => {
        setActiveSlide(newIndex);
    };
    const router = useRouter();

    const CustomDot = ({ onMove, index, onClick }: { onMove: any, index: any, onClick: any }) => {
        const isActive = index === activeSlide;
        return (
          <li
            className={`custom-dot ${isActive ? 'active' : ''}`}
            onClick={() => {
              onClick();
              handleSlideSelect(index);
            }}
          >
            <MaximizeIcon style={{ color: isActive ? 'black' : 'grey' }} />
          </li>
        );
      };
    const {
        data: products,
        isLoading,
        isFetching,
    } = useQuery<newArrivalProduct[],Error>(
        ["newArrivals"],
        async () => {
            let res = await axios.get("api/newArrivals/");
            return res.data.reverse();
        },
    );
    if(isLoading){
        return <div className="w-[90%] my-2 mx-auto"><Skeleton variant="rounded"  height={100} /></div>
    }

    return (
        <div className="mt-[10px]">
          {products && (
            <div className="relative">
              <div
                className="flex overflow-x-auto scroll-smooth p-4"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} // Firefox, IE/Edge
              >
                <div style={{ display: 'none' }} className="::-webkit-scrollbar" /> {/* For Webkit browsers */}
                {products.map((product, index) => (
                  <div className="flex-shrink-0 w-70" key={index}>
                    <NewArrivalItem item={product}  />
                  </div>
                ))}
                {/* Explore More Section */}
                <div
                  className="flex-shrink-0 w-72 flex flex-col items-center justify-center cursor-pointer"
                  onClick={() => router.push('/newArrivals')}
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
export default NewArrivalItems
