"use client";
import AddToCartButton from "@/components/AddToCartButton";
import LikeButton from "@/components/LikeButton";
import { newArrivalProduct } from "@/types/types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import "./coupons.css";
import { IoStar } from "react-icons/io5";
interface NewArrivalItemProps {
  item: newArrivalProduct;
  colorkey: number;
}
const NewArrivalItem: React.FC<NewArrivalItemProps> = ({ item, colorkey }) => {
  let color;
  if (colorkey < 4) {
    switch (colorkey) {
      case 0:
        color = "#E4FCFF";
        break;
      case 1:
        color = "#EEE7FF";
        break;
      case 2:
        color = "#D8E7FE";
        break;
      case 3:
        color = "#FFF3E7";
        break;
    }
  } else {
    switch (colorkey % 4) {
      case 0:
        color = "#E4FCFF";
        break;
      case 1:
        color = "#EEE7FF";
        break;
      case 2:
        color = "#D8E7FE";
        break;
      case 3:
        color = "#FFF3E7";
        break;
    }
  }
  const router = useRouter();

  return (
    //     <>
    //       {/* mobile */}
    //       <div  className="flex w-6/7 m-1 rounded-[20px] border p-2 shadow-md shadow-gray-500 md:hidden flex"
    //         style={{ backgroundColor: color }}
    //       >

    //         <div
    //           className="cursor-pointer relative min-w-[30%] h-full min-h-[152px]"
    //           onClick={() => router.push(`/${item.productID}`)}
    //         >
    //           <Image
    //             src={item.image.imageData || "/images/sample-product-image.png"}
    //             alt="product"
    //             fill
    //             className="object-contain"
    //           />
    //         </div>
    //         <div className="flex-grow pl-2 flex flex-col ">
    //           <div
    //             className="cursor-pointer text-start mb-3 mx-10  text-[20px] md:text-[25px] text-primary font-bold capitalize tracking-[0.8px] line-clamp-1"
    //             onClick={() => router.push(`/${item.productID}`)}
    //           >
    //             {item.productName}
    //             </div>
    //           <div className=" w-full flex justify-between items-center">
    //             <div className="flex mr-2 gap-1 items-center text-[20px] text-primary ">
    //               <IoStar color="#fcba03" size={32} />
    //               {item.rating || 4.3}
    //             </div>
    //                     <div
    //           className="cursor-pointer text-[22px] font-semibold tracking-[1.25px] text-primary"
    //           onClick={() => router.push(`/${item.productID}`)}
    //         >
    //                   { item.mrpPrice!=item.sellingPrice && <div className="cursor-pointer inline w-full text-center  font-semibold line-through text-[18px] tracking-[1px] text-gray-600">
    //                         ₹ {item.mrpPrice}{" "}
    //                       </div>
    // }
    //           ₹ {item.sellingPrice}
    //         </div>
    //           </div>
    //           <div className="flex justify-between mt-auto">
    //             <AddToCartButton id={item._id} productID={item.productID} />
    //             <LikeButton id={item._id} productID={item.productID} />
    //           </div>
    //         </div>
    //       </div>

    //       {/* web */}
    //       <div className="  relative h-50 border-[1px] flex flex-col items-center justify-between mx-2 my-5 p-2 rounded-[20px] bg-white text-[16px] shadow-[-4px_-4px_4px_0px_rgba(0,0,0,0.25)]  hidden md:flex">
    //         <div className="relative w-full">
    //           <div
    //             className="cursor-pointer relative w-full h-[170px] flex items-center justify-center z-[2] "
    //             onClick={() => router.push(`/${item.productID}`)}
    //           >
    //             <Image
    //               src={item.image.imageData || "/images/sample-product-image.png"}
    //               alt="product"
    //               fill
    //               className="object-contain bg-transparent h-full w-full"
    //               style={{ color: "transparent" }}
    //             />
    //           </div>
    //           <div
    //             style={{ background: color }}
    //             className="absolute top-0 left-1/2 -translate-x-1/2 bottom-0 w-[144px] h-[144px] bg-[#E4F3D8] z-[1] rounded-full"
    //           ></div>
    //         </div>

    //         <div
    //           className="cursor-pointer w-full mt-[10px] text-center text-primary font-bold capitalize text-[20px] line-clamp-2"
    //           onClick={() => router.push(`/${item.productID}`)}
    //         >
    //           {item.productName}
    //         </div>
    //         <div>
    //         { item.mrpPrice!=item.sellingPrice && <div className="cursor-pointer w-full text-center  font-semibold line-through text-[16px] tracking-[1px] text-gray-600">
    //                         ₹ {item.mrpPrice}{" "}
    //                       </div>
    // }
    //         <div
    //           className="cursor-pointer  text-center  font-semibold tracking-[1.25px] capitalize text-[25px] text-primary"
    //           onClick={() => router.push(`/${item.productID}`)}
    //         >
    //           ₹ {item.sellingPrice}
    //           { item.mrpPrice!=item.sellingPrice && <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className=" inline pl-2 w-11 h-11 sm:pl-2 sm:w-11 sm:h-11  "  style={{ color: "green" }}>
    //   <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-11.25a.75.75 0 0 0-1.5 0v4.59L7.3 9.24a.75.75 0 0 0-1.1 1.02l3.25 3.5a.75.75 0 0 0 1.1 0l3.25-3.5a.75.75 0 1 0-1.1-1.02l-1.95 2.1V6.75Z" clip-rule="evenodd" />
    // </svg>}
    //           {item.mrpPrice!=item.sellingPrice && <div className= " cursor-pointer    text-center inline font-semibold tracking-[1.25px] capitalize  text-[25px] " style={{ color: "green" }}>

    //           {Math.floor((item.mrpPrice-item.sellingPrice)/item.mrpPrice*100)}%
    //           </div>}

    //         </div>
    //         </div>

    //         <div className="flex gap-1 items-center text-[20px] text-primary">
    //           <IoStar color="#fcba03" size={32} />
    //           {item.rating || 4.3}
    //         </div>

    //         <AddToCartButton id={item._id} productID={item.productID} />
    //         <div className="absolute top-2 right-2 z-[5]">
    //           <LikeButton id={item._id} productID={item.productID} />
    //         </div>
    //       </div>
    //     </>
    <>
      <div className="rounded-xl border border-gray-100 p-2 md:p-4 shadow-md transition-shadow hover:shadow-xl flex flex-col h-[332px] md:h-[400px] max-w-[270px]">
      <LikeButton id={item._id} productID={item.productID} className="flex justify-end"/>
        {/* Image Section */}
        <div
          className="relative w-full h-[150px] md:h-[200px] mb-3 cursor-pointer"
          onClick={() => router.push(`/${item.productID}`)}
        >
          <Image
            src={item.image?.imageData || "/images/sample-product-image.png"}
            alt={item.productName || "Product Image"}
            fill
            className="object-contain rounded-lg"
          />
        </div>

        {/* Details Section */}
        <div className="flex flex-col flex-grow justify-between ">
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
          <div className="flex items-center  gap-1 md:gap-2">
            <div className="text-[16px] font-bold text-gray-900">
              ₹{item.sellingPrice}
            </div>
            <div className="text-[14px] text-gray-500 line-through">
              ₹{Math.round(item.sellingPrice * 1.25)}
            </div>
            <div className="text-[14px] text-[#D04646]">Saves</div>
          </div>

          {/* Action Buttons */}
          <div className="flex mt-2 gap-2">
            <AddToCartButton
              id={item._id}
              productID={item.productID}
              newVersion={true}
            />
            {/* <LikeButton
              id={categoryItem._id}
              productID={categoryItem.productID}
              extraFunc={refetch}
              isRefetching={isFetching}
            /> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default NewArrivalItem;
