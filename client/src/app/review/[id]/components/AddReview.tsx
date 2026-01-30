import { Rating } from '@mui/material'
import React from 'react'
import RateProductButton from './RateProductButton'
interface AddReviewProps {
    id: string
    productId: string
    avgReview: number
    noOfReviews: number
    refetch: ()=> void
    productRefetch : ()=> void
}
const AddReview: React.FC<AddReviewProps> = ({ id, productId , avgReview, noOfReviews, refetch, productRefetch}) => {
    return (
        <div className='flex w-full flex-col gap-1 items-center'>
            <div className='text-[#24423A] text-[45px] font-bold'>{(Math.round(avgReview*10)/10)}</div>
            <Rating name="half-rating-read" defaultValue={avgReview} precision={0.1} readOnly size='large' />
            <div className='font-extralight text-[18px] text-[#24423A]'>Based on {noOfReviews}+ {noOfReviews>1?'Reviews':'Review'}</div>
            
        </div>
    )
}

export default AddReview