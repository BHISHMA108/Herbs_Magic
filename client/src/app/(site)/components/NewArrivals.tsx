import React from "react";
import NewArrivalItems from "./NewArrivalItems";
import Link from "next/link";
const NewArrivals = () => {
  return (
    <div className="mt-[35px]">
      <div className="flex">
        <Link
          href={"/newArrivals"}
           className="pl-[20px] pr-[13px] text-primary text-[24px] font-semibold font-Lato"
        >
          New Arrivals
        </Link>
        
      </div>
      <NewArrivalItems />
    </div>
  );
};

export default NewArrivals;
