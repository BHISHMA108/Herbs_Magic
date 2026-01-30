'use client'
import { removeFromCart } from '@/redux/Features/cart/cartSlice'
import { decreaseQty, increaseQty } from '@/redux/Features/order/orderSlice'
import { AppDispatch } from '@/redux/store'
import { OrderItemtype } from '@/types/types'
import Image from 'next/image'
import { useRouter } from 'next/navigation' // Hook for programmatic navigation
import React from 'react'
import toast from 'react-hot-toast' // Library for displaying notifications
import { FaPlus, FaMinus } from 'react-icons/fa' // Icons for quantity buttons
import { MdDelete, MdDeleteOutline } from 'react-icons/md' // Icons for delete button
import { useDispatch, useSelector } from 'react-redux' // Redux hooks
import StarIcon from '@mui/icons-material/Star' // Material UI Star icon
import { sendGAEvent } from '@next/third-parties/google' // Google Analytics tracking
import * as fbq from '../../../utils/fbTracker' // Facebook Pixel tracking

// Define props interface for the component
interface OrderItemProps {
	OrderItem: OrderItemtype // Data for the specific order item
	refetch: () => void // Function to refetch cart data (passed from parent)
	isFetching: boolean // Boolean indicating if parent query is fetching
}

// Define the OrderItemMobile functional component
const OrderItemMobile: React.FC<OrderItemProps> = ({
	OrderItem, // Destructure props
	refetch,
	isFetching,
}) => {
	// Get Redux dispatch function
	const dispatch = useDispatch<AppDispatch>()
	// Get loading state from Redux cart slice
	const { isLoading } = useSelector((state: any) => state.cart)
	// Get Next.js router instance
	const router = useRouter()

	// Handler function to decrease item quantity
	const handleDecreaseQty = () => {
		// Prevent quantity from going below 1
		if (OrderItem.cartQuantity === 1) {
			toast('Quantity cannot be made 0')
			return
		}
		// Dispatch action to decrease quantity in Redux order state
		dispatch(decreaseQty(OrderItem._id))
		// Send analytics events
		sendGAEvent('event', 'cart_remove', { value: OrderItem.productId })
		fbq.event('cart_remove', { value: OrderItem.productId })
	}

	// Handler function to increase item quantity
	const handleIncreaseQty = () => {
		// Dispatch action to increase quantity in Redux order state
		dispatch(increaseQty(OrderItem._id))
		// Send analytics events
		sendGAEvent('event', 'cart_add', { value: OrderItem.productId })
		fbq.event('cart_add', { value: OrderItem.productId })
	}

	// Handler function to remove item from cart
	const handleRemoveFromCart = async () => {
		// Dispatch async action to remove item from cart
		await dispatch(removeFromCart({ productID: OrderItem.productId }))
		toast.success('Removed from cart')
		// Send analytics events
		sendGAEvent('event', 'cart_remove', { value: OrderItem.productId })
		fbq.event('cart_remove', { value: OrderItem.productId })
		// Trigger refetch of cart data in the parent component
		refetch()
	}

	return (
		<>
			<div className="flex flex-col">
				<div className="relative flex">
					{/* Product Image Section - Navigates to product page on click */}
					<div className="cursor-pointer min-w-[30%] flex items-center justify-center ml-[15px]">
						<div
							className="w-full h-[177px] relative"
							// Navigate to the product details page when image is clicked
							onClick={() =>
								router.push(`/${OrderItem.productId}`)
							}
						>
							<Image
								src={
									OrderItem.image.imageData ||
									'/images/sample-product-image.png'
								}
								fill
								alt="product"
								className="object-contain"
							/>
						</div>
					</div>
					{/* Product Details Section */}
					<div className="ml-3 flex flex-col overflow-hidden flex-grow">
						{/* Product Name - Navigates to product page on click */}
						<div
							className="cursor-pointer mt-[30px] text-[20px] text-[#484A49] font-bold tracking-[1px] capitalize line-clamp-1 overflow-hidden"
							// Navigate to the product details page when name is clicked
							onClick={() =>
								router.push(`/${OrderItem.productId}`)
							}
						>
							{OrderItem.productName}
						</div>
						{/* Rating and Price Display */}
						<div className="flex items-center justify-between mt-2">
							<p className="mr-3  opacity-70 text-lg">
								<StarIcon style={{ color: '#ffce14' }} />
								{/* Display average rating fixed to one decimal place */}
								{OrderItem.averageReview.toFixed(1)}
							</p>
							<p className="font-bold opacity-70 text-lg mr-3">
								₹ {OrderItem.sellingPrice}
							</p>
						</div>
						{/* Quantity Controls and Remove Button */}
						<div className="flex justify-between w-full items-center mt-3">
							{/* Quantity adjustment buttons */}
							<div className="flex gap-2">
								{' '}
								{/* Decrease quantity button */}
								<button
									// Disable button during loading/fetching states
									disabled={isLoading || isFetching}
								>
									{' '}
									<FaMinus
										className="flex items-center justify-center bg-primary rounded-full text-white p-1 hover:bg-bg-dark hover:text-primary cursor-pointer"
										size={18}
										// Call decrease quantity handler on click
										onClick={handleDecreaseQty}
									/>
								</button>
								{/* Display current quantity */}
								<p className="flex items-center justify-center text-[18px] font-semibold">
									{OrderItem.cartQuantity}
								</p>
								{/* Increase quantity button */}
								<button
									// Disable button during loading/fetching states
									disabled={isLoading || isFetching}
								>
									<FaPlus
										className="flex items-center justify-center bg-primary rounded-full text-white p-1 hover:bg-bg-dark hover:text-primary cursor-pointer"
										size={18}
										// Call increase quantity handler on click
										onClick={handleIncreaseQty}
									/>
								</button>
							</div>
							{/* Remove item button */}
							<button
								// Disable button during loading/fetching states
								disabled={isLoading || isFetching}
							>
								{' '}
								<MdDeleteOutline
									className="mr-2 cursor-pointer text-primary bg-bg-light hover:bg-primary hover:text-white rounded-full p-1 transition"
									size={35}
									// Call remove item handler on click
									onClick={handleRemoveFromCart}
								/>{' '}
							</button>{' '}
						</div>
					</div>
					{/* <div className="absolute w-[55%] h-[80px] drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)] bg-[#F2F486] bottom-0 left-0 z-[-1] rounded-r-full"></div> */}
				</div>
				{/* <hr className="text-[rgba(72, 74, 73, 0.55)] border-[1px]" /> */}
			</div>
		</>
	)
}

export default OrderItemMobile