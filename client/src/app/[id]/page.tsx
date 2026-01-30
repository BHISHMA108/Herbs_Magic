'use client'
import { LinearProgress } from '@mui/material'
import axios from 'axios'
import { useParams, useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { useQuery } from 'react-query'
import { useSelector } from 'react-redux'
import ImageSlider from './components/ImageSlider'
import { Producttype } from '@/types/types'
import AddToCartButton from '@/components/AddToCartButton'
import LikeButton from '@/components/LikeButton'
import Image from 'next/image'
import ProductDetails from './components/ProductDetails'
import { MdKeyboardDoubleArrowUp } from 'react-icons/md'
import Reviews from './components/Reviews'
import { IoIosStar } from 'react-icons/io'
import BuyNowButton from './components/BuyNowButton'
import { FaPlus, FaMinus } from 'react-icons/fa'
import { MRPConverter } from '@/actions/MRPConverter'
import { FaGreaterThan } from 'react-icons/fa'
import ShareButton from '@/components/ShareButton'
import RelatedProducts from '@/app/[id]/components/RelatedProducts'
import { relatedProductType } from '@/types/types'
import FAQ from './components/faq'
import Ingredients from './components/Ingredients'
import Footer from '@/app/(site)/components/Footer'

const Page = () => {
  const router = useRouter()
  const { id } = useParams()
  const pid = id as string 
  const { user } = useSelector((state: any) => state.auth)
  const [qtyCounter, setQtyCounter] = useState(1)

  const handleDecreaseQty = () => {
    if (qtyCounter > 1) setQtyCounter(qtyCounter - 1)
  }

  const handleIncreaseQty = () => {
    setQtyCounter(qtyCounter + 1)
  }

  const {
    data: product,
    isLoading,
    refetch,
    isFetching,
  } = useQuery<Producttype>(
    ['product', pid],

    {
      refetchOnMount: true,
      cacheTime: 0,
    }
  )

  const faqArray = [
    {
      category: 'Order',
      question: 'Is this product suitable for all skin types?',
      answer: 'You can place an order by selecting products and checking out.',
    },
    {
      category: 'Order',
      question: 'How will I know if my order has been confirmed?',
      answer: 'You will receive an email confirmation after placing your order.',
    },
    {
      category: 'Payment',
      question: 'Are there any shipping fees?',
      answer: 'Shipping fees depend on your location and order amount.',
    },
    {
      category: 'Order',
      question: 'What is the estimated time for my order?',
      answer: 'Around 3-4 days.',
    },
    {
      category: 'Order',
      question: 'Do you offer international shipping?',
      answer: 'No.',
    },
    {
      category: 'Order',
      question: 'Can I combine multiple orders into one shipment?',
      answer: 'Yes.',
    },
    {
      category: 'Order',
      question: 'How can I apply a discount code to my order?',
      answer: 'Yes.',
    },
  ]

  return (
    <>
      <div className="min-h-screen bg-white">
        <div className="fixed top-[70px] left-0 right-0 mt-6 w-full h-[4px] z-[2000]">
          {(isLoading || isFetching) && (
            <LinearProgress
              sx={{
                backgroundColor: '#FFFFFF',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: '#24423A',
                },
              }}
            />
          )}
        </div>
              {/* FAQ */}
              <div className="flex flex-col gap-2 sm:mt-2 py-4">
                <FAQ faqs={faqArray} />
              </div>
      </div>
      <Footer />
    </>
  )
}

export default Page
