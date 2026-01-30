'use client'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useForm } from 'react-hook-form'
import { RiImageAddFill } from 'react-icons/ri'
import Image from 'next/image'
import { GrClose } from 'react-icons/gr'
import { useQuery } from 'react-query'
import {
	FormControl,
	FormHelperText,
	InputLabel,
	MenuItem,
	Select,
	Switch,
	TextField,
} from '@mui/material'
import { Controller } from 'react-hook-form'

const Page = () => {
	const { user } = useSelector((state: any) => state.auth)
	const [blogBanner, setBanner] = useState<string>('')
	const [blogBan, setBan] = useState<File>()
	const [blogDate, setDate] = useState<Date>()
	const {
		register,
		handleSubmit,
		reset,
		control,
		formState: { errors },
	} = useForm<blogtype>({
		defaultValues: {
			title: '',
			author: '',
			category: [],
			content: '',
			ingredients: [],
			keywords: '',
		},
	})

	//   const { data: domains, isLoading: domainsLoading } = useQuery<ProductDomaintype[]>(['productDomains'], async () => {
	//     const response = await axios.get('/api/productDomain')
	//     return response.data;
	// })

	const uniqueCategories = [
		{
			img: '/images/skin c.png',
			category: 'All',
			link: 'Skin Care',
		},
		{
			img: '/images/hair care.png',
			category: 'HAIR CARE',
			link: 'Hair Care',
		},
		{
			img: '/images/body.png',
			category: 'BODY CARE',
			link: 'Fragrance',
		},
		{
			img: '/images/skin c.png',
			category: 'SKIN CARE',
			link: 'Skin Care',
		},

		{
			img: '/images/face.png',
			category: 'FACE CARE',
			link: 'Face Care',
		},
		{
			img: '/images/skin caree.png',
			category: 'HEALTH CARE',
			link: 'Health Care',
		},
		{
			img: '/images/diet.png',
			category: 'DIET CARE',
			link: 'Diet Care',
		},
		{
			img: '/images/home_remedies.png',
			category: 'HOME REMEDIES',
			link: 'Home Remedies',
		},
		{
			img: '/images/tips.png',
			category: 'TIPS & TRICKS',
			link: 'Tips & Tricks',
		},
		{
			img: '/images/fruits.png',
			category: 'FRUITS & VEGITABLES',
			link: 'Fruts & Vegitables',
		},
		{
			img: '/images/science_hinduism.png',
			category: 'HINDUISM SCIENCE',
			link: 'Hinduism Science',
		},
		{
			img: '/images/indian_culture.png',
			category: 'INDIAN CULTURE',
			link: 'Indian Culture',
		},
		{
			img: '/images/made_in_india.png',
			category: 'HISTORY OF INDIA',
			link: 'History of India',
		},
		{
			img: '/images/herbs.png',
			category: 'HERBS ',
			link: 'Herbs',
		},
		{
			img: '/images/ayurveda.png',
			category: 'AYURVEDA',
			link: 'Ayurveda',
		},
	]

	const {
		data: ingredients,
		isLoading,
		refetch,
		isFetching,
	} = useQuery<string[]>(['ingredients'], async () => {
		let res = await axios.get('/api/ingredients/')
		// console.log(res.data.ingredients);
		return res.data.ingredients
	})

	const onSubmit = async (data: blogtype) => {
		if (blogBan) {
			try {
				const res = await axios.post('/api/generateURL', {
					fileName: data.title,
					fileType: blogBan?.type,
					key: 'blogs',
				})
				const URL = res.data.URL
				const putResponse = await axios
					.put(URL, blogBan)
					.then(async (result) => {
						const finalURL = URL.split('?')
						const config = {
							headers: {
								Authorization: `Bearer ${user}`,
							},
						}
						const response = await axios.post(
							'/api/blogs/createBlog/',
							{ data, banner: finalURL[0], date: blogDate },
							config
						)
						toast.success(response.data.message)
						setBanner('')
						setBan(undefined)
						reset()
					})
			} catch (error) {
				toast.error('Internal Error!')
			}
		} else {
			toast.error('Please select a Banner/Image for blog..')
		}
	}

	const handleUploadClick = async (e: any) => {
		const file = e.target.files[0]
		setBan(file)
		return new Promise((resolve, reject) => {
			const reader = new FileReader()

			reader.onloadend = () => {
				const base64Image = reader.result
				resolve(base64Image)
			}

			reader.onerror = () => {
				reject(reader.error)
			}

			reader.readAsDataURL(file)
		})
			.then((base64Image: any) => {
				setBanner(base64Image)
				let currentDate = new Date()
				setDate(currentDate)
			})
			.catch((error) => {
				console.log(error)
			})
	}
	return (
		<div className="mx-5">
			<h1 className="text-[25px] text-center mb-5 font-[700]">
				Add a Blog
			</h1>
			<form
				className="flex flex-col gap-4"
				onSubmit={handleSubmit(onSubmit)}
			>
				<TextField
					className=""
					placeholder="Enter a title for blog..."
					fullWidth
					label="Title"
					variant="filled"
					{...register('title', { required: 'Title is required' })}
					error={!!errors.title}
					helperText={errors.title?.message}
				/>

				<TextField
					className="mb-2"
					placeholder="Enter Content"
					label="Content"
					variant="filled"
					fullWidth
					{...register('content', {
						required: 'Content is required',
					})}
					multiline
					minRows={5}
					error={!!errors.content}
					helperText={errors.content?.message}
				/>

				<TextField
					className="mt-2"
					placeholder="Enter Author name"
					label="Author Name"
					variant="filled"
					fullWidth
					{...register('author', { required: 'Author is required' })}
					error={!!errors.author}
					helperText={errors.author?.message}
				/>

				<TextField
					className="mt-2"
					placeholder="Enter SEO keywords (comma-separated)"
					label="SEO Keywords"
					variant="filled"
					fullWidth
					{...register('keywords', {
						required: 'Keywords are required',
					})}
					error={!!errors.keywords}
					helperText={errors.keywords?.message}
				/>

				<Controller
					name="category"
					control={control}
					render={({ field, fieldState }) => {
						return (
							<FormControl variant="filled">
								<InputLabel id="ageGroup-label">
									Categories
								</InputLabel>
								<Select
									multiple
									labelId="ageGroup-label"
									label="ageGroup"
									error={!!errors.category}
									{...field}
									className="w-[300px]"
								>
									{uniqueCategories?.map(
										(domain, index: number) => (
											<MenuItem
												key={index}
												value={domain.category}
											>
												{domain.category}
											</MenuItem>
										)
									)}
								</Select>
								{!!errors.ingredients ? (
									<FormHelperText error>
										{errors.ingredients?.message}
									</FormHelperText>
								) : null}
							</FormControl>
						)
					}}
				/>

				<Controller
					name="ingredients"
					control={control}
					render={({ field, fieldState }) => {
						return (
							<FormControl variant="filled">
								<InputLabel id="ageGroup-label">
									Ingredients
								</InputLabel>
								<Select
									multiple
									labelId="ageGroup-label"
									label="ageGroup"
									error={!!errors.ingredients}
									{...field}
									className="w-[300px]"
								>
									{ingredients?.map((ingr, index: number) => (
										<MenuItem key={index} value={ingr}>
											{ingr}
										</MenuItem>
									))}
								</Select>
								{!!errors.ingredients ? (
									<FormHelperText error>
										{errors.ingredients?.message}
									</FormHelperText>
								) : null}
							</FormControl>
						)
					}}
				/>

				{blogBanner ? (
					<div className="flex justify-center items-top pl-5">
						<div className="flex justify-center items-center">
							<Image
								width={200}
								height={200}
								src={blogBanner}
								quality={40}
								className="h-[200px] w-[200px] object-contain text-center"
								alt="img"
							/>
						</div>
						<button
							className="w-6 h-6 mt-8 ml-5 p-2"
							onClick={() => {
								setBanner('')
								setBan(undefined)
							}}
						>
							<GrClose className="" />
						</button>
					</div>
				) : (
					<label className="border-dashed border-[1px] px-[12px] flex items-center justify-center w-full h-full border-primary cursor-pointer">
						<RiImageAddFill size={40} color="#24423A" />
						<input
							accept="image/*"
							id="contained-button-file"
							type="file"
							onChange={handleUploadClick}
							className="hidden p-[5px] m-0"
						/>
					</label>
				)}

				<button
					type="submit"
					className="bg-primary w-full text-white rounded-lg py-1 px-3 my-2 text-center"
				>
					Submit
				</button>
			</form>
		</div>
	)
}

export default Page

export type blogtype = {
	author: string
	content: string
	title: string
	category: string[]
	banner: string
	date: string
	ingredients: []
	keywords: string
}
