"use client"
import { Rating } from "@mui/material";
import { ImUser } from "react-icons/im";
import axios from "axios";
import { useQuery } from "react-query";
// import image from '../../../public/images/Product-RoseAttar.png'
import Image from "next/image";
import { aboutUsType } from "@/types/types";

const Page = () => {
    var avgReview;
    const {
        data: aboutUs,
        isLoading: isLoad,
        refetch: ref,
        isFetching: isFetch,
    } = useQuery<aboutUsType>(
        ["aboutUs"],
        async () => {
            let res = await axios.get("/api/aboutUs/");
            return res.data;
        },
    );

    // console.log(aboutUs);


    return(
        <div className="mt-5">
            <div className='flex w-full flex-col gap-1 items-center'>
                <div className='text-[#24423A] text-[45px] font-bold'>{aboutUs?.avgReview.toPrecision(2)}</div>
                    <Rating name="half-rating-read" defaultValue={aboutUs?.avgReview ? aboutUs?.avgReview : 5} precision={0.2} readOnly size="large" />
                <div className='font-extralight text-[18px] text-[#24423A]'>Based on {aboutUs?.allaboutUs.length} + Reviews</div>        
            </div>
            
            <div className='flex flex-col gap-3 mx-2 my-3 mb-7'>
                <hr className='border-[1px] border-[#B2B7B6]'/>
                {
                    aboutUs?.allaboutUs && aboutUs.allaboutUs.map((review, index) => {
                        return (
                            <>
                                <div className='flex gap-2 flex-col' key={index}>
                                    <div className='flex gap-2'>
                                    <ImUser size={23} className='mt-[2.5px]'/>
                                        <div className='text-[20px] text-[#24423A] font-medium line-clamp-2 capitalize'>{review.name}</div>
                                    </div>
                                    <div className='text-[#24423A] text-[16px] font-light line-clamp-3'><span>&ldquo;</span>{review.description.slice(0,10000)}&rdquo;</div>   
                                    {/* Review Images */}
                                    <div className='flex'>
                                        <Image src={review.banner} width={100} height={100} alt='image' className='px-2 rounded-[20px] object-contain' quality={100}/>
                                    </div>
                                    <Rating name="size-small" defaultValue={review.review} precision={0.5} readOnly />
                                    <hr className='border-[1px] mt-3 border-[#B2B7B6]'/>
                                </div>
                            </>
                        )
                    })
                }    
            </div>
        </div>
    )
}

export default Page;