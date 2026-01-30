"use client";
import { WishListItemtype } from "@/types/types";
import React from "react";
import AddToCartButton from "@/components/AddToCartButton";
import LikeButton from "@/components/LikeButton";
import Image from "next/image";
import { useRouter } from "next/navigation";
import StarIcon from "@mui/icons-material/Star";

interface WishListItemProps {
  wishlistItem: WishListItemtype;
  refetch: () => void;
  isFetching: boolean;
}
const WishListItem: React.FC<WishListItemProps> = ({
  wishlistItem,
  refetch,
  isFetching,
}) => {
  const router = useRouter();
  return (
    <>
      <div className="flex flex-col">
        <div className="relative flex pb-[15px]  mb-[35px]">
          <div className="cursor-pointer min-w-[30%] flex items-center justify-center ml-[15px]">
            <div
              className="w-full h-[177px] relative"
              onClick={() => router.push(`/${wishlistItem.productID}`)}
            >
              <Image
                src={
                  wishlistItem.image.imageData ||
                  "/images/sample-product-image.png"
                }
                fill
                alt="product"
                className="object-contain"
              />
            </div>
          </div>
          <div className="ml-3 flex flex-col overflow-hidden flex-grow">
            <div
              className="cursor-pointer mt-[30px] text-[20px] text-[#484A49] font-bold tracking-[1px] capitalize line-clamp-1 overflow-hidden"
              onClick={() => router.push(`/${wishlistItem.productID}`)}
            >
              {wishlistItem.productName}
            </div>
            <div className="flex justify-between mt-2">
            
              <p className="mr-3 opacity-70 text-lg">
                <StarIcon style={{ color: "#ffce14" }} />{" "}
                {wishlistItem.averageReview.toFixed(1)}
              </p>
              <p className="font-bold opacity-70 text-lg mr-3">
                ₹ {wishlistItem.sellingPrice}
              </p>
             
            </div>
            <div className="flex justify-between w-full mt-auto">
              <div className="ml-[20px] ">
                <AddToCartButton
                  id={wishlistItem._id}
                  productID={wishlistItem.productID}
                />
              </div>
              <div className="mr-[15px] flex items-center justify-center">
                <LikeButton
                  id={wishlistItem._id}
                  productID={wishlistItem.productID}
                  extraFunc={refetch}
                  isRefetching={isFetching}
                  size={30}
                />
              </div>
            </div>
          </div>
          <div className="absolute w-1/2 h-[80px] drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)] bg-[#F2F486] bottom-0 left-0 z-[-1] rounded-r-full"></div>
        </div>
        <hr className="text-[rgba(72, 74, 73, 0.55)] border-[1px]" />
      </div>
    </>
  );
};

export default WishListItem;
