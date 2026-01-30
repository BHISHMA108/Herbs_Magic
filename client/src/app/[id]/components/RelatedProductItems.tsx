'use client'
import { MRPConverter } from '@/actions/MRPConverter';
import AddToCartButton from '@/components/AddToCartButton';
import LikeButton from '@/components/LikeButton';
import { bestSellerType } from '@/types/types';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react'
import { IoStar } from 'react-icons/io5'
interface BestSellerItemProps {
    item: bestSellerType
    colorkey: number
}
const RelatedProductItems: React.FC<BestSellerItemProps> = ({ item, colorkey }) => {
    const router = useRouter()
    let color
    if (colorkey <= 4) {
        switch (colorkey) {
            case (0):
                color = '#E4FCFF';
                break;
            case (1):
                color = '#EEE7FF';
                break;
            case (2):
                color = '#D8E7FE';
                break;
            case (3):
                color = '#FFF3E7';
                break;
        }
    } else {
        switch (colorkey % 4) {
            case (0):
                color = '#E4FCFF';
                break;
            case (1):
                color = '#EEE7FF';
                break;
            case (2):
                color = '#D8E7FE';
                break;
            case (3):
                color = '#FFF3E7';
                break;
        }

    }
    const discount = Math.round(
        ((item.mrpPrice - item.sellingPrice) / item.mrpPrice) * 100
      );
      
    return (
      
        <div className="relative h-full flex flex-col bg-white rounded-lg shadow-lg p-4">
          
        {/* Image Section */}
        <div className="relative w-full mt-[-18px] flex flex-col">
          <LikeButton id={item._id} 
    productID={item.productID} className='flex justify-end'/>
          <div
            className="cursor-pointer relative w-full h-[170px] flex items-center justify-center z-[2] top-4"
            onClick={() => router.push(`/${item.productID}`)}
          >
            <Image
              src={item.image.imageData || "/images/sample-product-image.png"}
              width={100}
              height={100}
              className="object-contain bg-transparent h-full w-full"
              alt="product"
            />
          </div>
  
          <div
            style={{ backgroundColor: color }}
            className="absolute top-[2.2rem] left-1/2 -translate-x-1/2 bottom-0 w-[144px] h-[144px] bg-[#E4F3D8] z-[1] rounded-full"
          ></div>
        </div>
  
        {/* Product Details */}
        <div className="w-full mt-6">
          {/* Product Name */}
          <div
            className="cursor-pointer text-[16px] font-medium font-Lato text-gray-800 capitalize tracking-[0.8px] line-clamp-2 overflow-hidden"
            onClick={() => router.push(`/${item.productID}`)}
          >
            {item.productName}
          </div>
  
          {/* Product Domain */}
          <div className="text-[14px] text-gray-500 font-Lato font-regular mt-1">{item.productDomain.name}</div>
  
           {/* Pricing */}
<div className="flex items-center md:gap-2 gap-1 md:mt-1">
  {/* Selling Price */}
  <span className="text-md font-semibold text-primary">
    ₹{item.sellingPrice}
  </span>

  {/* Original Price */}
  {item.mrpPrice && (
    <span className="text-[14px] md:text-sm text-gray-500 line-through">
      ₹{item.mrpPrice}
    </span>
  )}

  {/* Discount */}
  {discount > 0 && (
    <span className="text-[12px] md:text-sm text-[#D04646] font-regular mt-[-2px]">
      Saves {discount}%
    </span>
  )}
</div>
</div>
    
  
        {/* Add to Cart Button */}
        <div className="w-full ">
          <AddToCartButton
            id={item._id}
            productID={item.productID}
            className="w-full py-2 bg-primary text-white rounded-md text-center"
          />
        </div>
  
      </div>
    )
  }
      
    

export default RelatedProductItems