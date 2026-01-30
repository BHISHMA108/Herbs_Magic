'use client'

import React from 'react'
import { useQuery } from 'react-query'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import ProductReviews from './ProductReviews'
import { Reviewtype, Producttype } from '@/types/types'
import StyledProductReviews from './StyledProductReviews'


interface SampleProps {
  id: string
  productId: string
}


const ReviewsWithPhotos: React.FC<SampleProps> = ({ id, productId }) => {
  const router = useRouter()

  const { data: reviews } = useQuery<Reviewtype[]>(
    ['reviews', id],
    async () => {
      const res = await axios.get(`/api/reviews/product/${productId}`)
      return res.data; 
    },
    {
      refetchOnMount: true,
      cacheTime: 0,
    }
  )

  const { data: product } = useQuery<Producttype>(
    ['product', productId],
    async () => {
      const res = await axios.get(`api/products/${productId}`)
      return res.data.reverse();
    },
    {
      refetchOnMount: true,
      cacheTime: 0,
    }

    
  )

  return (
    <div className="flex-[3]">
      <div className="max-h-[none] md:max-h-[400px] overflow-y-visible md:overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300">
        {reviews && reviews.length > 0 ? (
          <StyledProductReviews reviews={reviews} />
        ) : (
          <div className="text-center text-gray-500">No reviews yet.</div>
        )}

        {reviews && reviews.length > 0 && (
          <div
            className="flex justify-center items-center mt-4 cursor-pointer md:mt-0"
            onClick={() => {
              router.push('/review/' + product?.productID)
            }}
          />
        )}
      </div>
    </div>
  )
}

export default ReviewsWithPhotos
