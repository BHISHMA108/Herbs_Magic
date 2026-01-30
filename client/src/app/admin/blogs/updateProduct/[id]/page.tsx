'use client'
import { LinearProgress } from '@mui/material'
import axios from 'axios'
import { useParams } from 'next/navigation'
import React from 'react'
import { useQuery } from 'react-query'
import UpdateBlogForm from './components/UpdateBlogForm'
import { blogtype } from '@/types/types'
const Page = () => {
	const { id } = useParams()

	const {
		data: blog,
		isLoading,
		refetch,
		isFetching,
	} = useQuery<blogtype>(
		['blog'],
		async () => {
			let res = await axios.get(`/api/blogs/getBlog/${id}`)
			return res.data.blog
		},
		{
			refetchOnMount: false,
			cacheTime: 0,
		}
	)
	return (
		<>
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
			<div className="text-center pb-4 sticky top-[70px] z-[50] bg-bg-light w-full text-[30px] text-primary uppercase tracking-[0.8px]">
				UPDATE blog
			</div>
			{isLoading && <div className="py-3">Loading blog....</div>}
			{isFetching && !isLoading && (
				<div className="py-3">Refetching....</div>
			)}

			{blog && <UpdateBlogForm product={blog} id={id} />}
		</>
	)
}

export default Page
