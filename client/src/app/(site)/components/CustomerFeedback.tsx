"use client";
import Image from "next/image";
import { Rating } from "@mui/material";
import { useRouter } from "next/navigation";
import { customerReviewType } from "@/types/types";
import { useQuery } from "react-query";
import axios from "axios";
import { Skeleton } from "@mui/material";
import { useState } from "react";
import Link from "next/link";

const CustomerFeedback = () => {
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const router = useRouter();
  const { data: products, isLoading } = useQuery<customerReviewType[], Error>(
    ["customerReview"],
    async () => {
      let res = await axios.get("/api/aboutUs/");
      return res.data.allaboutUs;
    }
  );

  if (isLoading) {
    return (
      <Skeleton
        variant="rounded"
        height={200}
        className="w-[90%] my-2 mx-auto"
      />
    );
  }

  if (!products) {
    return <div>No products available</div>; // or any other fallback UI
  }

  return (
    <div className="text-primary overflow-hidden py-8">
      <h1 className="ml-4 text-[24px] font-semibold mb-10">
        Customer Testimonials
      </h1>
      <div
        className="flex overflow-x-auto space-x-4 p-4 whitespace-nowrap scroll-smooth snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {(products ?? []).slice(0, 5).map((product, index) => (
          <div
            key={index}
            className="flex-none w-[260px] h-auto md:w-[338px] mt-20 md:mt-16 flex flex-col items-center text-center p-6 bg-[#F3FAF7] rounded-xl shadow-md"
          >
            <div className="">
              <Image
                src={product.banner}
                width={120}
                height={120}
                alt="Product Image"
                className="w-[auto] h-[170px] sm:w-[260px] sm:h-[260px] relative top-[-130px] rounded-full object-contain"
              />
            </div>
            <h2 className="text-lg font-bold mt-[-100px]">{product.name}</h2>
            <Rating
              readOnly
              value={product.review}
              size="medium"
              className="my-2"
            />
            <p className="w-full max-w-[250px] text-sm text-gray-600 font-semibold overflow-hidden text-ellipsis whitespace-normal">
              {product.heading}
            </p>
            <p className="text-sm mt-2 line-clamp-3 break-words whitespace-normal">
              {product.description}
            </p>
          </div>
        ))}

        {/* Explore More Section */}

        <div
          className="flex-shrink-0 w-72 flex flex-col items-center justify-center cursor-pointer"
          // onClick={() => router.push("/AllCustomerFeedbacks")}
        >
          <Link href="/allCustomerFeedbacks">
            <div className="flex items-center justify-center">
              <Image
                src="/images/forwardArrow.png"
                width={50}
                height={50}
                alt="arrow"
              />
            </div>
            <div className="text-center font-semibold tracking-[1.75px] text-[25px] uppercase">
              VIEW <br /> MORE
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CustomerFeedback;
