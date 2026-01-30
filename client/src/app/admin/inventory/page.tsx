'use client'
import { adminProducttype } from '@/types/types'
import axios from 'axios'
import React from 'react'
import { useQuery } from 'react-query'
import { useSelector } from 'react-redux'
import Product from './components/Product'
import { LinearProgress } from '@mui/material'
import { useState } from 'react'
import { FaGreaterThan } from 'react-icons/fa'
const Page = () => {
	const { user } = useSelector((state: any) => state.auth)
	const [noOfReviews, setNoOfImages] = useState(6)

	const {
		data: products,
		isLoading,
		isFetching,
		refetch,
	} = useQuery<adminProducttype[], Error>(['adminAllProducts'], async () => {
		let res = await axios.get('/api/admin/allProducts', {
			headers: {
				Authorization: `Bearer ${user}`,
			},
		})
		return res.data.reverse()
	})
	return (
		<div className="mx-2 my-[20px]">
			<div className="fixed top-[70px] left-0 right-0 w-full h-[4px] z-[2000]">
				{(isLoading || isFetching) && (
					<LinearProgress
						sx={{
							backgroundColor: '#EAEEB9',
							'& .MuiLinearProgress-bar': {
								backgroundColor: '#24423A',
							},
						}}
					/>
				)}
			</div>
			<div className="text-center pb-4 text-[30px] sticky top-[70px] z-[50] bg-bg-light w-full text-primary uppercase tracking-[0.8px]">
				Inventory
			</div>
			{isLoading && <div className="py-3">Loading products....</div>}
			{isFetching && !isLoading && (
				<div className="py-3">Refetching....</div>
			)}
			{products && (
				<div className="grid grid-cols-1 gap-[40px] mx-auto mb-[30px] min-[800px]:grid-cols-2 min-[1200px]:grid-cols-3 max-w-[1280px] ">
					{products
						.slice(0, noOfReviews)
						?.map((product, index: number) => (
							<Product
								product={product}
								key={index}
								refetch={refetch}
							/>
						))}
				</div>
			)}
			{products && noOfReviews < products.length ? (
				<div
					className="flex justify-center items-center"
					onClick={() => {
						setNoOfImages(noOfReviews + 6)
					}}
				>
					Show More <FaGreaterThan className="ml-2" />
				</div>
			) : (
				<></>
			)}
		</div>
	)
}

export default Page
