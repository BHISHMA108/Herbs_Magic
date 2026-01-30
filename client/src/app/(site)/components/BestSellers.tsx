import React from "react";
import BestSellerItems from "./BestSellerItems";
import Link from "next/link";
const BestSellers = () => {
  return (
    <div className="mt-3 md:mt-5">
      <div className="flex">
        <Link
          href="/bestSellers"
          className="pl-5 pr-5 text-primary text-[24px] font-semibold font-Lato"
        >
          Best Sellers
        </Link>
      </div>
      <BestSellerItems />
    </div>
  );
};

export default BestSellers;
