import useAuthModal from '@/hooks/useAuthModal'
import { initializeOrder } from '@/redux/Features/order/orderSlice'
import { Producttype } from '@/types/types'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
interface BuyNowButtonProps {
	product: Producttype
	productQuantity?: number
}

const BuyNowButton: React.FC<BuyNowButtonProps> = ({
	product,
	productQuantity,
}) => {
	const router = useRouter()
	const dispatch = useDispatch()
	const { user } = useSelector((state: any) => state.auth)
	const authModal = useAuthModal()

	const handleBuyNow = () => {
		// console.log("in BBUY")
		if (!user) {
			return authModal.onOpen()
		}

		dispatch(
			initializeOrder([
				{
					productName: product.productName,
					productID: product.productID,
					image: { imageData: product.image[0].imageData[0] },
					_id: product._id,
					mrpPrice: product.mrpPrice,
					gst: Number(product.gst),
					sellingPrice: Number(product.sellingPrice),
					offerPrice: Number(product.offerPrice),
					averageReview: product.review.averageReview, // Add this line
					productQuantity: productQuantity || 1,
				},
			])
		)

		router.push('/order/checkout/')
	}
	return (
		<button
			className="bg-white cursor-pointer font-semibold border-[1px] m-1 drop-shadow-md  text-[14px] uppercase border-gray tracking-[0.9px] px-[40px] py-[15px] rounded-full"
			onClick={handleBuyNow}
		>
			Buy Now
		</button>
	)
}

export default BuyNowButton
