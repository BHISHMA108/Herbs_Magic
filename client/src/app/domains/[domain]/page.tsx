"use client"
import Image from "next/image";
import { Rating } from "@mui/material";
import AddToCartButton from "@/components/AddToCartButton";
import Rose from "../../../../public/images/Turmeric.png";
import bg from "../../../../public/images/ingredients_bg.png";
import { FaRegHeart } from "react-icons/fa";
import blog1 from "../../../../public/images/blog banner.png";
import blog2 from "../../../../public/images/blog banner1.png";
import blog3 from "../../../../public/images/blog banner2.png";
import { useParams } from "next/navigation";
import { useQuery } from "react-query";
import axios from "axios";
import { IngredientType } from "@/types/types";
import { BlogItemType } from "@/types/types";
import { Producttype } from "@/types/types";


const Page = () => {
    const params = useParams();
    const domain = params.domain;

    // const {
    //     data: ingredient,
    //     isLoading: isLoad,
    //     refetch: ref,
    //     isFetching: isFetch,
    // } = useQuery<IngredientType>(
    //     ["ingredient"],
    //     async () => {
    //         let res = await axios.get("/api/ingredients/" + ing);
    //         return res.data;
    //     },
    // );
    
    // const {
    //     data: blogs,
    //     isLoading,
    //     refetch,
    //     isFetching,
    // } = useQuery<BlogItemType[], Error>(
    //     ["blogs"],
    //     async () => {
    //         let res = await axios.get("/api/blogsbyingredient/" + ing);
    //         return res.data.blogs;
    //     },
    // );
    // const {
    //     data: products,
    //     isLoading: isL,
    //     refetch: refet,
    //     isFetching: isFet,
    // } = useQuery<Producttype[], Error>(
    //     ["products"],
    //     async () => {
    //         let res = await axios.get("/api/productbyingredient/" + ing);
    //         return res.data.products;
    //     },
    // );



    return (
        <div className="mb-10">
            <div className="mt-5">
                <h1 className="text-center my-3 uppercase text-[23px] font-[700] text-primary">
                    {domain} care
                </h1>
            </div>

            <div className="grid grid-cols-[2fr_2fr] gap-3">
                {/* {
                    products && products.map((product, index) => {
                        return(
                            <div key={index} className="text-center">
                                <div className="">
                                    <div className="relative">
                                        <div className='cursor-pointer relative w-full h-[170px] flex items-center justify-center z-[2]'>
                                            <Image src={'/images/sample-product-image.png'} width={100} height={100} className='object-contain bg-transparent h-full w-full' alt='product ' />
                                        </div>
                                        <div className={`absolute top-[17px] left-1/2 -translate-x-1/2  bottom-0 w-[144px] h-[144px] bg-[#E4F3D8] z-[1] rounded-full`}>
                                        </div>
                                    </div>
                                    
                                    <h1 className="font-[600]">{product.productName.slice(0, 40)}{product.productName.length > 35 ? "..." : ""}</h1>
                                    <p className="text-[12px] opacity-50 mt-1">{product.productDomain.name}</p>
                                    <p className="font-[600]">₹ {product.sellingPrice}</p>
                                    <div className="flex gap-2 items-center justify-center">
                                        <Rating value={product.review.averageReview} readOnly />
                                        <p>({product.review.numberOfReviews})</p>
                                    </div>
                                    <AddToCartButton id="" productID={product._id} >

                                    </AddToCartButton>
                                </div>
                            </div>
                        )
                    })
                } */}
                <div className="text-center">
                    <div className="">
                        <div className="relative">
                            <div className='cursor-pointer relative w-full h-[170px] flex items-center justify-center z-[2]'>
                                <Image src={'/images/sample-product-image.png'} width={100} height={100} className='object-contain bg-transparent h-full w-full' alt='product ' />
                            </div>
                            <div className={`absolute top-[17px] left-1/2 -translate-x-1/2  bottom-0 w-[144px] h-[144px] bg-[#E4F3D8] z-[1] rounded-full`}>
                            </div>
                        </div>
                        
                        <h1 className="font-[600]">Haldi-Chandan Facepack</h1>
                        <p className="text-[12px] opacity-50 mt-1">Facecare</p>
                        <p className="font-[600]">₹450</p>
                        <div className="flex gap-2 items-center justify-center">
                            <Rating value={4} readOnly />
                            <p>(12)</p>
                        </div>
                        <AddToCartButton id="" productID="" >

                        </AddToCartButton>
                    </div>
                </div>
                <div className="text-center">
                    <div className="">
                        <div className="relative">
                            <div className='cursor-pointer relative w-full h-[170px] flex items-center justify-center z-[2]'>
                                <Image src={'/images/sample-product-image.png'} width={100} height={100} className='object-contain bg-transparent h-full w-full' alt='product ' />
                            </div>
                            <div className={`absolute top-[17px] left-1/2 -translate-x-1/2  bottom-0 w-[144px] h-[144px] bg-[#E4F3D8] z-[1] rounded-full`}>
                            </div>
                        </div>
                        
                        <h1 className="font-[600]">Haldi-Chandan Facepack</h1>
                        <p className="text-[12px] opacity-50 mt-1">Facecare</p>
                        <p className="font-[600]">₹450</p>
                        <div className="flex gap-2 items-center justify-center">
                            <Rating value={4} readOnly />
                            <p>(12)</p>
                        </div>
                        <AddToCartButton id="" productID="" >

                        </AddToCartButton>
                    </div>
                </div>
                <div className="text-center">
                    <div className="">
                        <div className="relative">
                            <div className='cursor-pointer relative w-full h-[170px] flex items-center justify-center z-[2]'>
                                <Image src={'/images/sample-product-image.png'} width={100} height={100} className='object-contain bg-transparent h-full w-full' alt='product ' />
                            </div>
                            <div className={`absolute top-[17px] left-1/2 -translate-x-1/2  bottom-0 w-[144px] h-[144px] bg-[#E4F3D8] z-[1] rounded-full`}>
                            </div>
                        </div>
                        
                        <h1 className="font-[600]">Haldi-Chandan Facepack</h1>
                        <p className="text-[12px] opacity-50 mt-1">Facecare</p>
                        <p className="font-[600]">₹450</p>
                        <div className="flex gap-2 items-center justify-center">
                            <Rating value={4} readOnly />
                            <p>(12)</p>
                        </div>
                        <AddToCartButton id="" productID="" >

                        </AddToCartButton>
                    </div>
                </div>
                <div className="text-center">
                    <div className="">
                        <div className="relative">
                            <div className='cursor-pointer relative w-full h-[170px] flex items-center justify-center z-[2]'>
                                <Image src={'/images/sample-product-image.png'} width={100} height={100} className='object-contain bg-transparent h-full w-full' alt='product ' />
                            </div>
                            <div className={`absolute top-[17px] left-1/2 -translate-x-1/2  bottom-0 w-[144px] h-[144px] bg-[#E4F3D8] z-[1] rounded-full`}>
                            </div>
                        </div>
                        
                        <h1 className="font-[600]">Haldi-Chandan Facepack</h1>
                        <p className="text-[12px] opacity-50 mt-1">Facecare</p>
                        <p className="font-[600]">₹450</p>
                        <div className="flex gap-2 items-center justify-center">
                            <Rating value={4} readOnly />
                            <p>(12)</p>
                        </div>
                        <AddToCartButton id="" productID="" >

                        </AddToCartButton>
                    </div>
                </div>
            </div>


            <div className="flex items-center justify-between px-5 bg-[#EAEEAF] py-2 mt-3">
                <h1 className="">SORT BY</h1>
                <h1>CATEGORY</h1>
                <h1>FILTERS</h1>
            </div>

            <div>
                <h1 className="mx-1 font-[600] mt-6 mb-3">
                    ALL YOU NEED TO KNOW ABOUT TURMERIC SKINCARE PRODUCTS
                </h1>
                <div className="relative overflow-hidden py-2">
                    <p className="text-[14px] mx-2 text-black font-[500]  z-40">
                        Herbs Magic is a Ayurvedic and Natural Beauty Products Brand that provides its customers with the Best of nature&apos;s natural, Plant-Based, Nourishing, and Affordable beauty products. Our Mission is to provide chemical-free, cruelty-free, natural, and ayurvedic beauty products, handcrafted using ethically sourced ingredients from different parts of India.
                    </p>
                    {/* <Image src={bg} alt="" className="absolute top-0" /> */}
                    <p className="font-[900] text-[10px] text-center mt-1">READ MORE</p>
                </div>  
                
            </div>
        

            <hr className="my-10 w-[63%] border-[1px] border-solid border-primary mx-auto" />


            <div>
                <div className="">
                    <h1 className="text-center text-[23px] font-[700] text-primary">
                        BLOG POSTS
                    </h1>
                </div>

                <div>
                    {/* {
                        blogs && blogs.map((blog, index) => {
                            return(
                                <div>
                                    <div className="grid grid-cols-[1.5fr_2fr] gap-[10px] w-auto mx-3 bg-[#E8FFE9] rounded-[10px] mt-7 pb-3 border-[1px] border-solid pt-3 shadow-[-4px_-4px_4px_0px_rgba(0,0,0,0.25)]">
                                    
                                    <div className="flex justify-center items-center ml-2">
                                    {
                                        blog.banner 
                                        ? 
                                        <Image src={blog.banner} width={100} height={100} alt="image" unoptimized className="w-[90%] h-auto rounded-[10px]"/>                                        
                                        :
                                        <Image src={blog3} alt="image" unoptimized className="w-[90%] h-auto rounded-[10px]"/>
                                    }
                                    </div>
                                    
                                    <div className="relative">
                                        <div className="">
                                            <h1 className="text-[#24423A] text-[16px] font-[700]">{blog.title}</h1>
                                        </div>
                                        <div className="flex mt-3 items-end">
                                            <div className="flex items-center justify-between w-[100%]">
                                                <h1 className="text-[14px]">February 16, 2023</h1>
                                                <FaRegHeart className='w-6 h-6 mr-3'/>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                </div>
                            )
                        })
                    } */}
                    <div className="grid grid-cols-[1.5fr_2fr] gap-[10px] w-auto mx-3 bg-[#E8FFE9] rounded-[10px] mt-7 pb-3 border-[1px] border-solid pt-3 shadow-[-4px_-4px_4px_0px_rgba(0,0,0,0.25)]">
                                    
                        <div className="flex justify-center items-center ml-2">
                            <Image src={blog3} alt="image" unoptimized className="w-[90%] h-auto rounded-[10px]"/>
                        </div>
                        
                        <div className="relative">
                            <div className="">
                                <h1 className="text-[#24423A] text-[16px] font-[700]">Reasons to Add Neem and Aloe Vera to your SkinCare Routine.</h1>
                            </div>
                            <div className="flex mt-3 items-end">
                                <div className="flex items-center justify-between w-[100%]">
                                    <h1 className="text-[14px]">February 16, 2023</h1>
                                    <FaRegHeart className='w-6 h-6 mr-3'/>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-[1.5fr_2fr] gap-[10px] w-auto mx-3 bg-[#E8FFE9] rounded-[10px] mt-7 pb-3 border-[1px] border-solid pt-3 shadow-[-4px_-4px_4px_0px_rgba(0,0,0,0.25)]">
                                    
                        <div className="flex justify-center items-center ml-2">
                            <Image unoptimized src={blog2} alt="image" className="w-[90%] h-auto rounded-[10px]"/>
                        </div>
                        
                        <div className="relative">
                            <div className="">
                                <h1 className="text-[#24423A] text-[16px] font-[700]">Reasons to Add Neem and Aloe Vera to your SkinCare Routine.</h1>
                            </div>
                            <div className="flex mt-3 items-end">
                                <div className="flex items-center justify-between w-[100%]">
                                    <h1 className="text-[14px]">February 16, 2023</h1>
                                    <FaRegHeart className='w-6 h-6 mr-3'/>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-[1.5fr_2fr] gap-[10px] w-auto mx-3 bg-[#E8FFE9] rounded-[10px] mt-7 pb-3 border-[1px] border-solid pt-3 shadow-[-4px_-4px_4px_0px_rgba(0,0,0,0.25)]">
                                    
                        <div className="flex justify-center items-center ml-2">
                            <Image unoptimized src={blog1} alt="image" className="w-[90%] h-auto rounded-[10px]"/>
                        </div>
                        
                        <div className="relative">
                            <div className="">
                                <h1 className="text-[#24423A] text-[16px] font-[700]">Reasons to Add Neem and Aloe Vera to your SkinCare Routine.</h1>
                            </div>
                            <div className="flex mt-3 items-end">
                                <div className="flex items-center justify-between w-[100%]">
                                    <h1 className="text-[14px]">February 16, 2023</h1>
                                    <FaRegHeart className='w-6 h-6 mr-3'/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Page;