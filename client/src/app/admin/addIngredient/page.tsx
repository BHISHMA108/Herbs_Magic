'use client'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useForm } from 'react-hook-form'
import { RiImageAddFill } from 'react-icons/ri'
import Image from 'next/image'
import { GrClose } from 'react-icons/gr'
import { TextField } from '@mui/material'
import Banner from '@/app/(site)/components/Banner'
import { Underdog } from 'next/font/google'

const Page = () => {
	const { user } = useSelector((state: any) => state.auth)
	const [blogBanner, setBanner] = useState<File>()
	const [banner, setBan] = useState<string>('')
	const [filename, setfilename] = useState<string>('')
	const {
		register,
		handleSubmit,
		reset,
		control,
		formState: { errors },
	} = useForm<ingredientType>({
		defaultValues: {
			name: '',
			description: '',
		},
	})

	const onSubmit = async (data: ingredientType) => {
		if (blogBanner) {
			try {
				const res = await axios.post('/api/generateURL', {
					fileName: data.name,
					fileType: blogBanner?.type,
					key: 'ingredients',
				})
				const URL = res.data.URL
				await axios.put(URL, blogBanner).then(async (result) => {
					const finalURL = URL.split('?')
					const config = {
						headers: { Authorization: `Bearer ${user}` },
					}
					const response = await axios.post(
						'/api/addIngredient',
						{ data, banner: finalURL[0] },
						config
					)
					if (response.status == 200) {
						toast.success(response.data.message)
						setBanner(undefined)
						setBan('')
						reset()
					} else {
						toast.error('Internal Error!')
					}
				})
			} catch (error) {
				toast.error('Internal Error!')
			}
		} else {
			toast.error('Please upload an Image!')
		}
	}

	const handleUploadClick = async (e: any) => {
		const file = e.target.files[0]
		setBanner(file)
		// console.log(blogBanner);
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
				setBan(base64Image)
			})
			.catch((error) => {
				console.log(error)
			})
	}
	return (
		<div className="mx-5">
			<h1 className="text-[25px] text-center mb-5 font-[700]">
				Add an Ingredient{' '}
			</h1>
			<form
				className="flex flex-col gap-4"
				onSubmit={handleSubmit(onSubmit)}
			>
				<TextField
					className=""
					placeholder="Enter a Name for Ingredient..."
					fullWidth
					label="Ingredient Name"
					variant="filled"
					{...register('name', { required: 'Name is required' })}
					error={!!errors.name}
					helperText={errors.name?.message}
				/>

				<TextField
					className="mb-2"
					placeholder="Enter Description"
					label="Description"
					variant="filled"
					fullWidth
					{...register('description', {
						required: 'Description is required',
					})}
					multiline
					minRows={5}
					error={!!errors.description}
					helperText={errors.description?.message}
				/>

				{blogBanner ? (
					<div className="flex justify-center items-top pl-5">
						<div className="flex justify-center items-center">
							<Image
								width={200}
								height={200}
								src={banner}
								quality={40}
								className="h-[200px] w-[200px] object-contain text-center"
								alt="img"
							/>
						</div>
						<button
							className="w-6 h-6 mt-8 ml-5 p-2"
							onClick={() => {
								setBan('')
								setBanner(undefined)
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
	category: string
	banner: string
	date: string
	ingredients: []
}

export type ingredientType = {
	name: string
	description: string
}
