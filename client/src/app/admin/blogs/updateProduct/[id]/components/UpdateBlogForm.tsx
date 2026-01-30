'use client'
import {
	ProductDomaintype,
	ProductFormValues,
	ProductTypetype,
	Producttype,
} from '@/types/types'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { DevTool } from '@hookform/devtools'
import {
	FormControl,
	FormHelperText,
	InputLabel,
	LinearProgress,
	MenuItem,
	Select,
	Switch,
	TextField,
} from '@mui/material'
import { RiImageAddFill } from 'react-icons/ri'
import { GrClose } from 'react-icons/gr'
import Image from 'next/image'
import { getInitials } from '@/actions/getInitials'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import { blogtype } from '@/types/types'
interface updateBlogFormProps {
	product: blogtype
	id: string | string[]
}
const UpdateBlogForm: React.FC<updateBlogFormProps> = ({ product, id }) => {
	const [isLoading, setIsLoading] = React.useState(false)
	React.useEffect(() => {
		setBanner(product.banner)
	}, [product])
	const [blogBanner, setBanner] = useState<string>('')
	const [blogDate, setDate] = useState<Date>()
	const [bannerFile, setBannerFile] = useState<File>()
	const {
		register,
		handleSubmit,
		control,
		reset,
		formState: { errors },
	} = useForm<blogtype>({
		defaultValues: {
			title: product.title,
			author: product.author,
			category: product.category,
			content: product.content,
			keywords: product.keywords,
		},
	})

	const onSubmit = async (data: blogtype) => {
		setIsLoading(true)
		try {
			// console.log(data, bannerFile)
			if (bannerFile) {
				const res = await axios.post('/api/generateURL', {
					fileName: data.title,
					fileType: bannerFile?.type,
					key: 'blogs',
				})
				const URL = res.data.URL
				const putResponse = await axios
					.put(URL, bannerFile)
					.then(async (result) => {
						const finalURL = URL.split('?')
						const config = {
							headers: {
								Authorization: `Bearer ${user}`,
							},
						}
						const productData = {
							...data,
							banner: finalURL[0],
							date: blogDate,
						}
						console.log('prd', productData)
						const response = await axios.put(
							`/api/blogs/updateBlog/${product._id}`,
							{ productData },
							config
						)
						toast.success(response.data.message)
						router.push('/admin/blogs')
						reset()
						setBanner('')
						setBannerFile(undefined)
					})
			} else {
				const config = {
					headers: {
						Authorization: `Bearer ${user}`,
					},
				}
				const productData = {
					...data,
					banner: blogBanner,
					date: blogDate,
				}

				console.log('prd', productData)

				const response = await axios.put(
					`/api/blogs/updateBlog/${product._id}`,
					{ productData },
					config
				)
				toast.success(response.data.message)
				router.push('/admin/blogs')
				reset()
				setBanner('')
			}
		} catch (error) {
			toast.error('Internal Error!')
		}
	}

	const handleUploadClick = async (e: any) => {
		const file = e.target.files[0]
		setBannerFile(file)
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

	const { user } = useSelector((state: any) => state.auth)
	const router = useRouter()

	return (
		<div className="mx-5">
			<div className="fixed top-[70px] left-0 right-0 w-full h-[4px] z-[2000]">
				{isLoading && (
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
			<DevTool control={control} />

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
					placeholder="Enter Category"
					label="Category"
					variant="filled"
					fullWidth
					{...register('category', {
						required: 'Category is required',
					})}
					error={!!errors.category}
					helperText={errors.category?.message}
				/>

				<TextField
					className="mt-2"
					placeholder="Enter SEO Keywords (Comma Separated)"
					label="Keywords"
					variant="filled"
					fullWidth
					{...register('keywords', {
						required: 'Keywords are required',
					})}
					error={!!errors.keywords}
					helperText={errors.keywords?.message}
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
								setBannerFile(undefined)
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

export default UpdateBlogForm
