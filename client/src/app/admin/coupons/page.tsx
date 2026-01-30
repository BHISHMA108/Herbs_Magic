'use client'
import Image from 'next/image'
import { MdContentCopy } from 'react-icons/md'
import { MdOutlineEdit } from 'react-icons/md'
import { RiDeleteBin6Line } from 'react-icons/ri'
import { Switch } from '@mui/material'
import Modal from '@/components/Modal'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { CouponType } from '@/types/types'
import { useQuery } from 'react-query'
import axios from 'axios'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'

const Page = () => {
	const { user } = useSelector((state: any) => state.auth)

	const router = useRouter()
	const [isOpen, setIsOpen] = useState(false)
	const [deleteId, setDeleteId] = useState('')
	const {
		data: coupons,
		isLoading,
		isFetching,
		refetch,
	} = useQuery<CouponType[], Error>(['coupons'], async () => {
		let res = await axios.get('/api/offers/status/active')
		return res.data.data
	})

	const handleDeleteOffer = async () => {
		try {
			const config = {
				headers: {
					Authorization: `Bearer ${user}`,
				},
			}
			const response = await axios.post(
				'/api/offers',
				{ _id: deleteId },
				config
			)
			if (response.status == 200) {
				toast.success(response.data.message)
				setDeleteId('')
				refetch()
			} else {
				toast.error('Internal Server Error')
			}
		} catch (error) {
			toast.error('Internal Error!')
		}

		setIsOpen(false)
	}

	return (
		<div className="w-[100%] px-20">
			<table className="w-[100%]">
				{/* Table Heading */}
				<th className="bg-[#FFE0CC] rounded-t-[10px] grid grid-cols-[1fr_5fr_2fr_1fr_1fr_1fr] flex item-center ">
					<td className="p-5 py-4">Sr. No.</td>
					<td className="p-5 py-4">Coupons</td>
					<td className="p-5 py-4">End Date</td>
					<td className="p-5 py-4">Status</td>
					<td className="p-5 py-4">Edit </td>
					<td className="p-5 py-4">Delete</td>
				</th>
				{/* Table Row */}
				{coupons &&
					coupons.map((coupon, index) => {
						return (
							<tr
								key={index}
								className="grid grid-cols-[1fr_5fr_2fr_1fr_1fr_1fr] text-center my-5"
							>
								<td className="flex items-center justify-center text-center">
									{index + 1}
								</td>
								<td className="px-5">
									<div className="flex items-center justify-center gap-[40px]">
										<Image
											src={'/images/banner-face-new.png'}
											className="rounded-[10px]"
											width={230}
											height={100}
											alt="Image"
										/>
										<div>
											<h1 className="text-left mb-2">
												{coupon.couponTitle}
											</h1>
											<div className="flex">
												<p className="">
													{
														coupon
															.applicableProducts
															?.length
													}{' '}
													products
												</p>
												<span className="mx-3">
													&#x2022;
												</span>
												<p>5 sub coupons</p>
											</div>
										</div>
									</div>
								</td>
								<td className="flex items-center justify-center text-center">
									{coupon.schedule?.endDate
										? coupon.schedule?.endDate.toLocaleString()
										: 'NA'}
								</td>
								<td className="flex items-center justify-center text-center">
									<Switch
										checked={coupon.couponStatus}
										className="text-[#1DA772]  cursor-pointer"
									/>
								</td>
								<td className="flex items-center justify-center text-center">
									<MdContentCopy
										size={27}
										className="text-gray  cursor-pointer"
									/>
								</td>
								<td
									className="flex items-center justify-center text-center"
									onClick={(e) => {
										setIsOpen(true)
										setDeleteId(coupon._id)
									}}
								>
									<RiDeleteBin6Line
										size={27}
										className="text-[#FF7066] cursor-pointer"
									/>
								</td>
							</tr>
						)
					})}
			</table>
			<button
				onClick={() => {
					router.push('/admin/coupons/addCoupon')
				}}
				className="fixed z-100 right-10 bottom-5 rounded-full bg-[#1DA772] text-white px-4 text-[40px] w-[60px] h-[60px] flex items-center justify-center pb-[4px]"
			>
				+
			</button>
			<Modal
				isOpen={isOpen}
				onChange={() => {
					setIsOpen(false)
				}}
			>
				<div className="px-[200px] my-2">
					<h1>
						Are you sure? This particular coupon will be deleted
						permanently !
					</h1>
					<div className="flex items-center gap-[30px] mt-5">
						<button
							className="px-3 py-1 border-solid border-[#1DA772] text-[#1DA772] border-[1px] rounded-[10px]"
							onClick={() => {
								setIsOpen(false)
							}}
						>
							Cancel
						</button>
						<button
							onClick={handleDeleteOffer}
							className="px-3 py-1 bg-[#FF4033] text-white rounded-[10px]"
						>
							Delete
						</button>
					</div>
				</div>
			</Modal>
		</div>
	)
}

export default Page
