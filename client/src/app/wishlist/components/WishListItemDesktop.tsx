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

const WishListItemDesktop: React.FC<WishListItemProps> = ({
  wishlistItem,
  refetch,
  isFetching,
}) => {
  const router = useRouter();

  return (
    <div className="w-[16rem] h-[25rem] bg-white shadow p-2 m-"> {/* Matching NewArrival container */}
      <div className="flex flex-col h-full">
        {/* Like Button aligned top right */}

        {/* Image Section - Adjusted to match NewArrival proportions */}
        <div></div>
        <div
          className="w-full h-[200px] flex justify-center items-center mb-1 cursor-pointer"
          onClick={() => router.push(`/${wishlistItem.productID}`)}
        >
          <Image
            width={240}
            height={200}
            className="object-contain w-full h-full"
            src={
              wishlistItem.image.imageData ||
              "/images/sample-product-image.png"
            }
            alt="product"
          />
        </div>

        {/* Info Section */}
        <div className="flex flex-col flex-grow px-2">
          <p
            className="cursor-pointer mb-2 text-black tracking-[1.15px] line-clamp-3 text-start"
            onClick={() => router.push(`/${wishlistItem.productID}`)}
          >
            {wishlistItem.productName}
          </p>

          <div className="flex items-start justify-left gap-4 mb-3">
            <p className="flex items-center opacity-70 text-base">
              <StarIcon style={{ color: "#ffce14" }} className="mr-1" />
              {wishlistItem.averageReview.toFixed(1)}
            </p>

            <p className="font-bold text-lg">
              ₹{wishlistItem.sellingPrice}
            </p>
          </div>

          <div className="mt-auto ">
            <AddToCartButton
              id={wishlistItem._id}
              productID={wishlistItem.productID}
              className="w-full border-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WishListItemDesktop;