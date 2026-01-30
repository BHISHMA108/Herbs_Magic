'use client'
import Image from 'next/image'
import { useQuery } from 'react-query'
import { CouponType } from '@/types/types'
import axios from 'axios'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const Page = () => {
	const router = useRouter()
	const [isOpen, setIsOpen] = useState(false)
	const {
		data: coupons,
		isLoading,
		isFetching,
	} = useQuery<CouponType[], Error>(['coupons'], async () => {
		let res = await axios.get('/api/offers/status/active')
		return res.data.data
	})
	console.log(coupons)
	return (
		<div className="mb-5">
			<div className="flex justify-between ">
				<div className="flex items-center flex-grow">
					<hr className="border-[1px] text-[#484a498c] opacity-[0.55] w-full" />
				</div>
				<div className="mx-3 text-[30px] font-semibold tracking-[1.75px] text-primary">
					PROMOTIONS
				</div>
				<div className="flex items-center flex-grow">
					<hr className="border-[1px] text-[#484a498c] opacity-[0.55] w-full" />
				</div>
			</div>

			{/* Coupons */}
			{coupons &&
				coupons.map((coupon, index) => {
					return (
						<div key={index} className="mt-5">
							<div
								className="flex items-center justify-center w-[100%] cursor-pointer"
								onClick={() => {
									router.push(
										'/coupons/' + coupon.couponTitle
									)
								}}
							>
								{coupon.bannerImage ? (
									<Image
										src={coupon.bannerImage}
										width={100}
										height={100}
										quality={100}
										unoptimized
										alt="Image"
										className="w-[90%] rounded-[10px]"
									/>
								) : (
									<Image
										src={'/images/banner-skin-new1.jpg'}
										width={100}
										height={100}
										quality={100}
										unoptimized
										alt="Image"
										className="w-[90%] rounded-[10px]"
									/>
								)}
							</div>
							<div className="mt-3 px-4 py-2 text-[13px] text-[#24423A] font-[600] border-solid border-black border-[1px] rounded-[10px] mx-5">
								<div className="flex justify-between">
									<h1 className="">
										TERMS AND CONDITIONS FOR OFFER
									</h1>
									{isOpen ? (
										<div
											className="border-[2px] rounded-full w-[20px] pb-[1px] h-[20px] flex items-center justify-center text-[15px] cursor-pointer"
											onClick={() => {
												setIsOpen(false)
											}}
										>
											x
										</div>
									) : (
										<div
											className="border-[2px] rounded-full w-[20px] pb-[1px] h-[20px] flex items-center justify-center text-[15px] cursor-pointer"
											onClick={() => {
												setIsOpen(true)
											}}
										>
											+
										</div>
									)}
								</div>
								{isOpen ? (
									<div className="mt-2 text-[10px]">
										<p>
											<span className="mr-1">
												&#8226;
											</span>
											Pick your 10% off on orders above ₹
											1000. <br />
											<span className="mr-1">
												&#8226;
											</span>
											The offer is valid from January 1st,
											2024 till stocks last.
											<br />
											<span className="mr-1">
												&#8226;
											</span>
											Complimentary Surprise Gift can be
											claimed on the checkout page.
											Maximum Limit per order – 5 units.
											<br />
											<span className="mr-1">
												&#8226;
											</span>
											Offer is not valid on purchase of
											gift certificates.
											<br />
											<span className="mr-1">
												&#8226;
											</span>
											Only one gift voucher can be used
											per order and cannot be combined
											with any other voucher. Any balance
											voucher amount cannot be carried
											forward or reused.
											<br />
											<span className="mr-1">
												&#8226;
											</span>
											Herbs Magic reserves the right to
											amend/add/remove/modify (wholly or
											partially) these terms & conditions
											at any time. Herbs Magic’s decision
											shall be final without need for
											intimation.
											<br />
											<span className="mr-1">
												&#8226;
											</span>
											Requests for return/exchange/refund
											of the Complimentary gifts will not
											be entertained.
											<br />
											<span className="mr-1">
												&#8226;
											</span>
											For any issues, please contact
											Customer Support at
											care@herbsmagic.com or
											1-800-555-HERB.
											<br />
										</p>
									</div>
								) : (
									' '
								)}
							</div>
						</div>
					)
				})}
		</div>
	)
}

export default Page
