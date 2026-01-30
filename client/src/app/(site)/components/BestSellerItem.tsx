import AddToCartButton from '@/components/AddToCartButton';
import LikeButton from '@/components/LikeButton';
import { bestSellerType } from '@/types/types';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';

interface BestSellerItemProps {
  item: bestSellerType;
  colorkey: number;
}

const BestSellerItem: React.FC<BestSellerItemProps> = ({ item, colorkey }) => {
  const router = useRouter();
  let color;

  // Set background color based on colorkey
  const colors = ['#E4FCFF', '#EEE7FF', '#D8E7FE', '#FFF3E7'];
  color = colors[colorkey % 4];

  const discount =
    item.mrpPrice && item.sellingPrice
      ? Math.round(((item.mrpPrice - item.sellingPrice) / item.mrpPrice) * 100)
      : 0;

  return (
    <div
      className="relative md:h-[398px] md:w-[240px] h-[332px] w-[175px] flex flex-col items-center justify-between mx-2 p-4 bg-white rounded-lg shadow-md text-[16px] border border-gray-200"
      style={{ backgroundColor: color }}
    >
      {/* Product Image and Bestseller Badge */}
      <div className="relative w-full flex flex-col">
        <LikeButton
          id={item._id}
          productID={item.productID}
          className="flex justify-end items-end"
        />

        <div
          className="cursor-pointer relative w-full md:h-[150px] h-[134px] flex items-center justify-center"
          onClick={() => router.push(`/${item.productID}`)}
        >
          <Image
            src={
              item.image?.imageData?.startsWith('http')
                ? item.image.imageData
                : '/images/sample-product-image.png'
            }
            fill
            className="object-contain h-full w-full"
            alt={item.productName || 'product'}
            loading="lazy"
          />
        </div>
      </div>

      {/* Product Details */}
      <div className="w-full md:mt-6">
        {/* Product Name */}
        <div
          className="cursor-pointer text-[16px] font-medium font-Lato text-gray-800 capitalize tracking-[0.8px] line-clamp-3 overflow-hidden"
          onClick={() => router.push(`/${item.productID}`)}
        >
          {item.productName || 'Product Name'}
        </div>

        {/* Product Domain */}
        <div className="text-[14px] text-gray-500 font-Lato font-regular md:mt-1">
          {item.productDomain?.name || 'N/A'}
        </div>

        {/* Pricing */}
        <div className="flex items-center md:gap-2 gap-1 md:mt-1">
          <span className="text-md font-semibold text-primary">
            ₹{item.sellingPrice || '0'}
          </span>

          {item.mrpPrice && (
            <span className="text-[14px] md:text-sm text-gray-500 line-through">
              ₹{item.mrpPrice}
            </span>
          )}

          {discount > 0 && (
            <span className="text-[12px] md:text-sm text-[#D04646] font-regular mt-[-2px]">
              Saves {discount}%
            </span>
          )}
        </div>
      </div>

      {/* Add to Cart Button */}
      {item.productCount > 0 && (
        <div className="w-full">
          <AddToCartButton
            id={item._id}
            productID={item.productID}
            className="w-full md:py-2 py-1 bg-[#003334] rounded-sm text-[16px] text-center text-white font-light"
          />
        </div>
      )}
    </div>
  );
};

export default BestSellerItem;
