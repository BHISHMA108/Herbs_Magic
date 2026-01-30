'use client'
import React from 'react'
import { useQuery, useQueryClient } from 'react-query'
import axios from 'axios'
import AddReview from './AddReview'
import { Reviewtype } from '@/types/types'
import ProductReviews from './ProductReviews'
import { useRouter } from 'next/navigation'
import { FaGreaterThan } from 'react-icons/fa'
import { Producttype } from '@/types/types'
import ReviewPhotos from '@/app/review/[id]/components/ReviewPhotos'

interface ReviewsProps {
  pid: string
  id: string
  productId: string
  avgReview: number
  noOfReviews: number
  refetch: () => void
}

const Reviews: React.FC<ReviewsProps> = ({
  pid,
  id,
  productId,
  avgReview,
  noOfReviews,
  refetch: productRefetch,
}) => {
  const queryClient = useQueryClient()
  const router = useRouter()

  const {
    data: reviews,
    refetch: reviewsRefetch,
  } = useQuery<Reviewtype[]>(
    ['reviews', id],
    async () => {
      const res = await axios.get(`/api/reviews/product/${productId}`)
      return res.data
    },
    {
      refetchOnMount: true,
      cacheTime: 0,
    }
  )

  const handleReviewSubmitted = () => {
    productRefetch()
    reviewsRefetch()
    queryClient.invalidateQueries(['reviews', id])
  }

  const {
    data: product,
    isLoading,
    refetch,
    isFetching,
  } = useQuery<Producttype>(
    ['product', pid],
    async () => {
      const res = await axios.get(`api/products/${pid}`)
      return res.data
    },
    {
      refetchOnMount: true,
      cacheTime: 0,
    }
  )

  return (
    <div className="flex flex-col md:flex-row bg-[#FFFFFF] p-4 rounded-lg border mt-4 gap-6">
      {/* Left Column: Review Form */}
      <div className="flex-[1] md:border-r-0 md:pb-6 md:mb-6">
        <AddReview
          id={id}
          productId={productId}
          avgReview={avgReview}
          noOfReviews={noOfReviews}
          reviews={reviews || []}
          refetch={handleReviewSubmitted}
          productRefetch={productRefetch}
        />
      </div>

      {/* Right Column: Reviews */}
      <div className="flex-[3]">
        <div className="max-h-[none] md:max-h-[400px] overflow-y-visible md:overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300">

          {/* Original */}

          {reviews && reviews.length > 0 ? (
            <ProductReviews
              reviews={
                typeof window !== 'undefined' && window.innerWidth < 768
                  ? reviews.slice(0, 3)
                  : reviews.slice(0, 5)
              }
            />
          ) : (
            <div className="text-center text-gray-500">No reviews yet.</div>
          )}



          {reviews && reviews.length > 0 && (
            <div
              className="flex justify-center items-center mt-4 cursor-pointer md:mt-0"
              onClick={() => {
                router.push('/review/' + product?.productID)
              }}
            >
              Read More <FaGreaterThan className="ml-2" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Reviews
