'use client'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'
import { IoIosArrowBack } from 'react-icons/io'
import * as fbq from '../../../utils/fbTracker'
import { sendGAEvent } from '@next/third-parties/google'

// Stateless client‑side page shown after successful checkout
// Fires Facebook Pixel & GA events once on mount, then presents confirmation UI
const Page = () => {
	const router = useRouter()

	// Fire conversion analytics only in browser context
	if (typeof window !== 'undefined') {
		fbq.event('order_placed', { value: new Date().toString() })
		sendGAEvent('event', 'cart_add', { value: new Date().toString() })
	}

	return (
		<div className='h-[80vh]'>
			<div className="flex flex-col items-center max-w-[400px] mx-auto justify-center ">
				{/* Order Confirmation Illustration */}
				<div className="my-6 w-full max-w-[360px]">
					<img
						src={"/images/confirmOrder.png"}
						alt="order-confirmation"
						className="w-full object-contain"
					/>
				</div>
				{/* Order Confirmed Text */}
				<div className="text-center">
					<h1 className="text-[20px] font-bold mb-2">Order Confirmed</h1>
					<p className="text-gray-600 mb-1 text-[14px]">Your Order #1023 Placed With Success.</p>
					<p className="text-gray-600 text-[14px]">You can see the order status any time.</p>
				</div>
				{/* Action Buttons */}
				<div className="w-full max-w-[600px] flex justify-between gap-4 px-4 mt-8">
					<button
						className="w-1/2 py-4 bg-white border border-gray-300 text-gray-700 rounded-md font-medium text-[16px]"
						onClick={() => router.push('/')}
					>
						Back to Home
					</button>
					<button
						className="w-1/2 py-4 bg-[#24423A] text-white rounded-md font-medium  text-[16px]"
						onClick={() => router.push('/user/order-info')}
					>
						Track Order
					</button>
				</div>
			</div>
		</div>
	)
}

export default Page