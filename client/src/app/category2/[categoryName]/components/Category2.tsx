"use client";
import AddToCartButton from "@/components/AddToCartButton";
import LikeButton from "@/components/LikeButton";
import { ProductDomaintype, Producttype, ProductTypetype } from '@/types/types';
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import './coupons.css';
import { IoStar } from "react-icons/io5";

interface Category2Props {
  item: Producttype;
  colorkey: number;
}

const Category2: React.FC<Category2Props> = ({ item, colorkey }) => {
  const router = useRouter();
  
  const calculateDiscount = () => {
    const originalPrice = item.mrpPrice * 1.25;
    return Math.round(
      ((originalPrice - item.mrpPrice) / originalPrice) * 100
    );
  };

  return (
    <div className="rounded-xl border border-gray-100 p-2 md:p-4 shadow-md transition-shadow hover:shadow-xl flex flex-col h-[332px] md:h-[400px] max-w-[270px]">
      {/* Image Section */}
      <div
        className="relative w-full h-[150px] md:h-[200px] mb-3 cursor-pointer"
        onClick={() => router.push(`/${item.productID}`)}
      >
        <Image
          src={item.image && item.image[0] && item.image[0].imageData && item.image[0].imageData[0]|| "/images/sample-product-image.png"}
          alt={item.productName || "Product Image"}
          fill
          className="object-contain rounded-lg"
        />
      </div>

      {/* Details Section */}
      <div className="flex flex-col flex-grow justify-between">
        {/* Product Name */}
        <div
          className="cursor-pointer text-[14px] font-medium text-gray-900 line-clamp-2 mb-1"
          onClick={() => router.push(`/${item.productID}`)}
        >
          {item.productName}
        </div>

        {/* Product Domain */}
        <div className="text-sm text-gray-500 mb-1">
          {item.productDomain?.name || "Category"}
        </div>

        {/* Pricing Section */}
        <div className="flex items-center gap-1 md:gap-2">
          <div className="text-[16px] font-bold text-gray-900">
            ₹{item.mrpPrice}
          </div>
          <div className="text-[14px] text-gray-500 line-through">
            ₹{Math.round(item.mrpPrice * 1.25)}
          </div>
          <div className="text-[14px] text-[#D04646]">
            Saves {calculateDiscount()}%
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex mt-2 gap-2">
          <AddToCartButton
            id={item._id}
            productID={item.productID}
            newVersion={true}
          />
          {/* Like button is hidden, but kept in code for functionality */}
          <div className="hidden">
            <LikeButton id={item._id} productID={item.productID} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category2;