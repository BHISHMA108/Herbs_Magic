'use client'
import Image from 'next/image'
import { MdOutlineEdit } from 'react-icons/md'
import { RiDeleteBin6Line } from 'react-icons/ri'
import Modal from '@/components/Modal'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { blogtype } from '@/types/types'
import { useQuery } from 'react-query'
import axios from 'axios'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'

import React, { useEffect, useRef } from 'react'

const Page = () => {
	const { user } = useSelector((state: any) => state.auth)
	const router = useRouter()
	const inputElement = useRef<HTMLInputElement | null>(null)
	const [searchType, setSearchType] = React.useState<
		'Recent' | 'Featured' | 'Popular'
	>('Recent')
	const [search, setSearch] = React.useState('')
	const [filteredNames, setFilteredNames] = React.useState<
		{ _id: string; productName: string; productID: string }[]
	>([])
	const [blogNames, setblogNames] = React.useState<
		{ _id: string; title: string; category: string }[]
	>([])
	useEffect(() => {
		if (inputElement.current) {
			inputElement.current.focus()
		}
	}, [])

	const [isOpen, setIsOpen] = useState(false)
	const [deleteId, setDeleteId] = useState('')
	const { data: blogs, refetch } = useQuery<blogtype[], Error>(
		['blogs'],
		async () => {
			const res = await fetch('/api/blogs/getAllBlogs')
			const data = await res.json()
			return data.allBlogs.reverse()
		}
	)

	const handleDeleteOffer = async () => {
		try {
			const config = {
				headers: {
					Authorization: `Bearer ${user}`,
				},
			}
			const response = await axios.delete(
				`/api/blogs/deleteBlog/${deleteId}`,
				config
			)

			if (response.status == 200) {
				toast.success(response.data.message)
				refetch()
				setDeleteId('')
			} else {
				toast.error('Internal Server Error')
			}
		} catch (error) {
			toast.error('Internal Error!')
		}

		setIsOpen(false)
	}
	const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearch(e.target.value);
	
		if (blogs && blogs.length > 0) {
			setblogNames(
				blogs.filter(
					(i) =>
						e.target.value !== '' &&
						(typeof i.title === 'string' &&
							i.title
								.toLowerCase()
								.replace(/ /g, '')
								.includes(
									e.target.value.toLowerCase().replace(/ /g, '')
								)) ||
						(typeof i.category === 'string' &&
							i.category
								.toLowerCase()
								.replace(/ /g, '')
								.includes(
									e.target.value.toLowerCase().replace(/ /g, '')
								))
				)
			);
		}
	};
	return (
		<div className="w-full mr-10 ">
			<div className="top right-5 w-full ">
				<div className="flex px-[18px] gap-2 justify-between pb-[4px]">
					{/* Search bar */}
					<div className="p-1 flex border-[1px] rounded-xl border-[#24423acc] w-11/12 h-[46px]">
						{/* SearchIcon */}
						<div className="h-full w-[46px] flex justify-center items-center">
							<MdOutlineEdit color="#24423A" size={25} />
						</div>
						{/* Search input */}
						<div className="flex align-center items-center bg-[#F9FFF0] w-fit rounded-full flex-grow">
							<input
								id="search-input"
								value={search}
								onChange={handleSearch}
								type="text"
								ref={inputElement}
								placeholder="Blog name here to Edit..."
								className="outline-none bg-[#F9FFF0] w-full text-slate-600 tracking-[0.8px]"
							/>
						</div>
					</div>

					{/* Clear search button */}
					<button
						className="text-[#24423A] px-1 font-medium tracking-[1.6px] underline cursor-pointer"
						onClick={() => {
							setSearch('')
							setFilteredNames([])
							if (inputElement.current) {
								inputElement.current.focus()
							}
						}}
					>
						clear
					</button>
				</div>

				{/* Nothing found text */}
				{blogNames &&
					blogNames.length > 0 &&
					blogNames.length === 0 &&
					search !== '' && (
						<div className="flex top right-10 flex-col my-5 gap-4">
							Nothing found!
						</div>
					)}

				{/* Filtered products name */}
				{blogNames.length > 0 && (
					<div className="flex flex-col gap-4 absolute top-[60px] right-10">
						{blogNames?.map((name, index: number) => (
							<div
								className="flex flex-col cursor-pointer w-full max-w-[300px]"
								onClick={() =>
									router.push(
										`/admin/blogs/updateProduct/${name._id}`
									)
								}
								key={index}
							>
								<div className="text-lg pb-[10px]">
									{name.title}
								</div>
								<hr className="w-full h-[0.5px] bg-[#484a4963] text-[#484a4963]" />
							</div>
						))}
					</div>
				)}
			</div>
			<table className="w-[100%]">
				{/* Table Heading */}
				<th className="bg-[#FFE0CC] rounded-t-[10px]  flex item-center ">
					<td className="p-5 py-4">Sr. No.</td>
					<td className="p-5 py-4">blogs</td>
					<td className="p-5 py-4">Title</td>
					<td className="p-20 py-4">Author</td>
					<td className="p-5 py-4">Edit </td>
					<td className="p-5 py-4">Delete</td>
					<td className="p-5 py-4">Views</td>
					<td className="p-5 py-4">Comments</td>
				</th>
				{/* Table Row */}
				{blogs &&
					blogs.map((blog, index) => {
						return (
							<tr
								key={index}
								className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr_1fr_1fr_1fr] flex item-center my-5"
							>
								<td className="flex items-center justify-center text-center">
									{index + 1}
								</td>
								<td className="px-5">
									<div className="flex items-center justify-center">
										{blog.banner ? (
											<Image
												src={blog.banner}
												className="rounded-[10px]"
												width={230}
												height={100}
												alt="Banner Image"
											/>
										) : (
											<b>Image not attached</b>
										)}
									</div>
								</td>
								<td className="flex items-center text-left">
									<div>
										<h1 className="text-left mb-1">
											{blog.title}
										</h1>
									</div>
								</td>
								<td className="flex items-center justify-center text-center">
									{blog.author}
								</td>
								{/*<td className="flex items-center justify-center text-center"><Switch checked={blog.blogstatus} className="text-[#1DA772] cursor-pointer"/></td> */}
								<td className="flex items-center justify-center text-center">
									<MdOutlineEdit
										size={27}
										className="text-gray cursor-pointer"
										onClick={() =>
											router.push(
												`/admin/blogs/updateProduct/${blog._id}`
											)
										}
									/>
								</td>
								<td
									className="flex items-center justify-center text-center"
									onClick={() => {
										setIsOpen(true)
										setDeleteId(blog._id)
									}}
								>
									<RiDeleteBin6Line
										size={27}
										className="text-[#FF7066] cursor-pointer"
									/>
								</td>
								<td className="flex items-center justify-center text-center">
									{blog.views}
								</td>
								<td className="flex items-center justify-center text-center">
									{blog.comments.length}
								</td>
							</tr>
						)
					})}
			</table>
			<button
				onClick={() => {
					router.push('/admin/addBlog')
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
						Are you sure? This particular blog will be deleted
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
