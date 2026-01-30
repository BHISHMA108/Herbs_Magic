import React, { useState } from 'react'
import { useQuery } from 'react-query'
import axios from 'axios'
import AddReview from './AddReview'
import { Reviewtype } from '@/types/types'
import ProductReviews from './ProductReviews'
import { Checkbox } from '@mui/material'
import { FaGreaterThan } from "react-icons/fa";
import Image from 'next/image';
import ReviewsWithPhotos from './ReviewsWithPhotos'
import ReviewPhotos from './ReviewPhotos'

interface ReviewsProps {
  id: string
  productId: string
  avgReview: number
  noOfReviews: number
  productImages: string[]
  refetch: () => void
}

const Reviews: React.FC<ReviewsProps> = ({ id, productId, avgReview, noOfReviews, productImages, refetch: productRefetch }) => {
  const [withPhotos, setWithPhotos] = useState(false);
  const {
    data: reviews,
    isLoading,
    refetch,
    isFetching,
  } = useQuery<Reviewtype[]>(
    ["reviews",id],
    async () => {
      let res = await axios.post('/api/reviews', { reviews: id });
      return res.data;
    }, {
    refetchOnMount: true,
    cacheTime: 0
  }
  );

  return (
    <div className='mt-[35px]'>

      {/* Header */}
      <div className='flex justify-center'>
        <div className='tracking-[1.35px] text-primary text-[27px] font-semibold uppercase bg-[#F9FFF0] px-2'>REVIEWS</div>

      </div>
      <hr className='border-[1px] text-[#484a498c] opacity-[0.55] w-full relative top-[-20px] z-[-10] ' />
      {/* Average rating and stars */}
      <AddReview id={id} productId={productId} avgReview={avgReview} noOfReviews={noOfReviews} refetch={refetch} productRefetch={productRefetch} />

      <div className='flex justify-between px-3 mt-2'>
        <h1 className='text-[#24423A] text-[27px] font-[700]'>{noOfReviews} Reviews</h1>
        <h1><Checkbox onClick={(e) => { console.log(e) }} onChange={(e) => setWithPhotos(e.target.checked)} className='p-0 m-0' /> With Photo</h1>
      </div>

      {/* Product Images */}
      <div className='px-4 mt-4 mb-6'>
        <div className='flex justify-between  items-center'>
          <h1 className='text-[#24423A] text-[18px] font-[500]'>Product Images</h1>
          {/* <h1 className=' cursor-pointer font-[400] text-[#484A49] text-[14px] flex items-center'>See all Photos<FaGreaterThan className='ml-2' /></h1> */}
        </div>
        <div className='flex mt-2 '>
          <div className='w-70 flex justify'>
            {productImages &&
              productImages.map((image, index) => {
                return (
                  <div className='' key={index}>
                    <Image src={image} width={100} height={100} alt='image' className='px-2 rounded-[20px] object-contain' quality={100} />
                  </div>
                )
              })
            }
          </div>

          


        </div>
        {/* Review Photos */}
          {withPhotos && reviews && reviews.length > 0 && (
            <div className='ml-4 w-full'>
              <ReviewPhotos reviews={reviews} />
            </div>
          )}

        {/* All product Reviews */}

        <div className='mt-10'>
          <ReviewsWithPhotos id={id} productId={productId}></ReviewsWithPhotos>
        </div>
      </div>


    </div>
  )
}

export default Reviews
