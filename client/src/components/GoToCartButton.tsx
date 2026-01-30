"use client";
import { useRouter } from "next/navigation";
import React from "react";
import { twMerge } from "tailwind-merge";

const GoToCartButton = ({
  className,
  newVersion = false,
}: {
  className?: string;
  newVersion?: boolean;
}) => {
  const router = useRouter();

  const handleGoToCart = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    router.push("/cart");
  };

  return !newVersion ? (
    <button
      className={twMerge(
        "w-full bg-primary text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-primary-dark transition",
        className
      )}
      onClick={handleGoToCart}
    >
      GO TO CART
    </button>
  ) : (
    <button
      className={twMerge(
        "w-full bg-primary py-2 text-white rounded-lg text-sm font-medium hover:bg-primary-dark transition",
        className
      )}
      onClick={handleGoToCart}
    >
      Go To Cart
    </button>
  );
};

export default GoToCartButton;
