'use client'
import {
	ProductDomaintype,
	ProductFormValues,
	ProductTypetype,
} from '@/types/types'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { DevTool } from '@hookform/devtools'
import { AxiosError } from 'axios';
import {
	FormControl,
	FormHelperText,
	InputLabel,
	MenuItem,
	Select,
	Switch,
	TextField,
	LinearProgress,
} from '@mui/material'
import { RiImageAddFill } from 'react-icons/ri'
import { GrClose } from 'react-icons/gr'
import Image from 'next/image'
import { getInitials } from '@/actions/getInitials'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import { useQuery } from 'react-query'
import { MdOutlineCancel } from 'react-icons/md'
import { error } from 'console'

interface AddProductFormProps {
	types: ProductTypetype[]
	domains: ProductDomaintype[]
}

interface ingredients {
	image: string
}

interface SpecialIngredient {
	id: number
	ingredient: string
	desc: string
}
const AddProductForm: React.FC<AddProductFormProps> = ({ types, domains }) => {
	const [Loading, setLoading] = useState<boolean>(false)
	const [productIngredients, setProductIngredients] = useState<ingredients[]>(
		[]
	)
	const [specialIngredients, setSpecialIngredients] = useState<SpecialIngredient[]>([
		{
			id: 0,
			ingredient: '',
			desc: '',
		},
	])
	const [counter, setCounter] = useState(0);
	const [newspecialIngredient, setNewSpecialIngredient] = useState("")
	const [newspecialDescription, setNewSpecialDescription] = useState("")
	const [ingImageFiles, setIngImageFiles] = useState<File[]>([])
	const [prodImageFiles, setProdImageFiles] = useState<File[]>([])
	const [image, setImage] = React.useState<string[]>([])
	const {
		register,
		handleSubmit,
		control,
		formState: { errors },
	} = useForm<ProductFormValues>({
		defaultValues: {
			productName: '',
			productType: types[0]._id,
			productDomain: domains[0]._id,
			mrpPrice: '',
			gst: '',
			gstCode: '',
			sellingPrice: '',
			offerPrice: '',
			skinType: 'Dry Skin',
			productBenefits: '',
			specialIngredients: '',
			materialTypeFree: ['Paraben Free'],
			ingredients: [],
			genderTarget: 'Male',
			directions: '',
			description: '',
			customerAgeGroup: '5+',
			recommendedUses: '',
			specialFeatures: '',
			approvedBy: '',
			recyclable: false,
			status: false,
			trendingNow: false,
			newArrival: false,
			bestSeller: false,
			category: ['Acne control'],
			keywords: 'Herbal Product',
		},
	})

	const {
		data: ingredients,
		isLoading,
		refetch,
		isFetching,
	} = useQuery<string[]>(['ingredients'], async () => {
		let res = await axios.get('/api/ingredients/')
		return res.data.ingredients
	})

	const handleUploadClick = async (e: any) => {
		const file = e.target.files[0]
		setProdImageFiles([...prodImageFiles, file])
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
				setImage([...image, base64Image as string])
			})
			.catch((error) => {
				console.log(error)
			})
	}

	const handleIngImageClick = async (e: any, index1: number) => {
		const file = e.target.files[0]
		setIngImageFiles([...ingImageFiles, file])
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
				// setImage([ ...image,base64Image as string])
				const newList = [...productIngredients]
				newList.map((pr, index) => {
					if (index1 === index) {
						pr.image = base64Image
					}
				})
				setProductIngredients(newList)
			})
			.catch((error) => {
				console.log(error)
			})
	}

	const handleAddIngredient = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		const newIngredient = {
			id: counter,
			ingredient: newspecialIngredient,
			desc: newspecialDescription,
		};

		setSpecialIngredients([...specialIngredients, newIngredient]); // Add new ingredient
		setCounter((currentCounter) => currentCounter + 1); // Increment counter
		setNewSpecialIngredient(''); // Clear the ingredient input field
		setNewSpecialDescription(''); // Clear the description input field
	};
	const deleteIng = (index: number) => {
		const confirmDelete = window.confirm('Are you sure you want to delete this ingredient?');
		if (confirmDelete) {
			const updatedIngredients = [...specialIngredients];
			updatedIngredients.splice(index, 1);
			setSpecialIngredients(updatedIngredients);
		}
	};
	React.useEffect(() => {
		localStorage.setItem('specialIngredients', JSON.stringify(specialIngredients));
	}, [specialIngredients]);

	const { user } = useSelector((state: any) => state.auth)
	const router = useRouter()

	const onSubmit = async (data: ProductFormValues) => {
		console.log('Form submitted', data);
		setLoading(true)
		const uploadProdImageAndGetUrl = async (
			imageFile: File,
			itr: Number
		) => {
			const res = await axios.post('/api/generateURL', {
				fileName: data.productName + '-' + itr,
				fileType: imageFile?.type,
				key: `products/${data.productName}`,
			})
			const URL = res.data.URL
			const putResponse = await axios.put(URL, imageFile)
			const finalURL = URL.split('?')
			return finalURL[0]
		}
		const uploadIngImageAndGetUrl = async (
			imageFile: File,
			itr: number
		) => {
			const res = await axios.post('/api/generateURL', {
				fileName: data.productName + '-ingredient-' + itr,
				fileType: imageFile?.type,
				key: `products/${data.productName}/ingredients`,
			})
			const URL = res.data.URL
			const putResponse = await axios.put(URL, imageFile)
			const finalURL = URL.split('?')
			return finalURL[0]
		}
		const uploadProdImages = async (imageFiles: File[]) => {
			const signedUrls = []
			var itr: number = 0
			for (const imagePath of imageFiles) {
				try {
					const signedUrl = await uploadProdImageAndGetUrl(
						imagePath,
						itr
					)
					signedUrls.push(signedUrl)
					itr += 1
				} catch (error) {
					console.error('Error uploading image:', error)
				}
			}
			return signedUrls
		}
		const uploadIngImages = async (imageFiles: File[]) => {
			const signedUrls = []
			var itr: number = 0
			for (const imagePath of imageFiles) {
				try {
					const signedUrl = await uploadIngImageAndGetUrl(
						imagePath,
						itr
					)
					signedUrls.push(signedUrl)
					itr += 1
				} catch (error) {
					console.error('Error uploading image:', error)
				}
			}
			return signedUrls
		}

		try {
			const getProdImageUrls = async () => {
				await uploadIngImages(ingImageFiles).then(async (result) => {
					const ingImages = result
					await uploadProdImages(prodImageFiles).then(
						async (result1) => {
							const prodImages = result1
							const domain = domains.filter(
								(d) => d._id === data.productDomain
							)[0]
							const init = domain.initials
							const productID =
								init + getInitials(data.productName)
							const productData = {
								productID,
								image: prodImages,
								...data,
								productIngredients: ingImages,
								specialIngredients,
							}

							const config = {
								headers: {
									'Content-Type': 'application/json',
									Authorization: `Bearer ${user}`,
								},

							}
							
							const response = await axios.post(
								'/api/products',
								productData,
								config
							)
							console.log(response);
							// console.log(productData);
							toast.success('Product added successfully')
							setLoading(false)
							router.push('/admin/inventory')
							// console.log(prodImageFiles, ingImageFiles);
						}
					)
				})
			}
			getProdImageUrls()
		} catch (error: unknown) {
			if (error instanceof AxiosError) {
				// Now you can safely access AxiosError properties
				toast.error(`Error: ${error.response?.data?.message || 'Failed to add product'}`);
				console.error('Axios Error:', error.response?.data);
			} else {
				// Handle non-Axios errors (e.g., network issues or unexpected errors)
				toast.error('An unexpected error occurred.');
				console.error('Unexpected Error:', error);
			}
		}
	}

	return (
		<div className="w-full flex justify-center ">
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
				className="max-w-[1300px]   flex flex-col my-3 gap-4 w-[90%]"
				onSubmit={handleSubmit(onSubmit)}
			>
				{/* Product Name */}
				<TextField
					variant="filled"
					{...register('productName', {
						required: 'Product Name is required',
					})}
					error={!!errors.productName}
					helperText={errors.productName?.message}
					label="Product Name"
					placeholder="Enter Product Name here"
				/>

				{/* Product Domain */}
				<Controller
					name="productDomain"
					rules={{ required: 'Product Domain is required' }}
					control={control}
					render={({ field, fieldState }) => {
						return (
							<FormControl variant="filled">
								<InputLabel id="domain-label">
									Product Domain
								</InputLabel>
								<Select
									labelId="domain-label"
									label="domain"
									error={!!errors.productDomain}
									{...field}
								>
									{domains.map((domain, index: number) => (
										<MenuItem
											key={index}
											value={domain._id}
										>
											{domain.name}
										</MenuItem>
									))}
								</Select>
								{!!errors.productDomain ? (
									<FormHelperText error>
										{errors.productDomain?.message}
									</FormHelperText>
								) : null}
							</FormControl>
						)
					}}
				/>

				{/* Product Type */}
				<Controller
					name="productType"
					rules={{ required: 'Product Type is required' }}
					control={control}
					render={({ field, fieldState }) => {
						return (
							<FormControl variant="filled">
								<InputLabel id="type-label">
									Product Type
								</InputLabel>
								<Select
									labelId="type-label"
									label="type"
									error={!!errors.productType}
									{...field}
								>
									{types.map((type, index: number) => (
										<MenuItem key={index} value={type._id}>
											{type.name}
										</MenuItem>
									))}
								</Select>
								{!!errors.productType ? (
									<FormHelperText error>
										{errors.productType?.message}
									</FormHelperText>
								) : null}
							</FormControl>
						)
					}}
				/>

				{/* Ingredients Section */}
				<div>
					<hr className="my-5" />
					<div>
						<h1 className="text-primary text-center uppercase font-[600]">
							Ingredients Section
						</h1>
					</div>
					{productIngredients.map((ing, index) => {
						return (
							<div key={index} className="">
								{index > 0 ? <hr className="my-5" /> : ''}
								<div className="flex justify-between">
									<h1 className="my-2">
										Ingredient {index + 1}
									</h1>
									<MdOutlineCancel
										onClick={() => {
											deleteIng(index)
										}}
										size={30}
									/>
								</div>
								{/* <TextField className='w-full' variant='filled' name='name' type='string' onChange={(e) => {handleIngNameChange(e, index)}} label='Ingredient Name' placeholder='Enter Ingredient Name' /> */}

								<div className="cursor-pointer my-2 flex items-center justify-center">
									{ing.image ? (
										<div className="flex justify-center">
											<Image
												src={ing.image}
												alt="Image"
												width={100}
												height={100}
											/>
										</div>
									) : (
										<label className="border-dashed border-[1px]  py-[6px] px-[12px] flex items-center justify-center w-full h-full border-primary cursor-pointer">
											<RiImageAddFill
												size={40}
												color="#24423A"
											/>
											<input
												accept="image/*"
												id="contained-button-file"
												type="file"
												onChange={(e) => {
													handleIngImageClick(
														e,
														index
													)
													console.log(
														productIngredients
													)
												}}
												className="hidden p-[5px] m-0"
											/>
										</label>
									)}
								</div>

								{/* <TextField variant='filled' name='bullet1' className='w-full my-2' type='string' label='Bullet 1' onChange={(e) => {handleIngBullet1Change(e, index)}} placeholder='Enter Bullet Point' />
                                    <TextField variant='filled' name='bullet2' className='w-full my-2' type='string' label='Bullet 2' onChange={(e) => {handleIngBullet2Change(e, index)}} placeholder='Enter Bullet Point' />
                                    <TextField variant='filled' name='bullet3' className='w-full my-2' type='string' label='Bullet 3' onChange={(e) => {handleIngBullet3Change(e, index)}} placeholder='Enter Bullet Point' /> */}
							</div>
						)
					})}

					<div className="flex justify-center mt-4">
						<button
							className="bg-primary px-4 py-2 rounded-[10px] text-white"
							onClick={handleAddIngredient}
						>
							Add Ingredient
						</button>
					</div>

					<hr className="my-5" />
				</div>

				{/* Shop by Ingredients */}
				<Controller
					name="ingredients"
					// rules={{ required: 'Product Type is required' }}
					control={control}
					render={({ field, fieldState }) => {
						return (
							<FormControl variant="filled">
								<InputLabel id="type-label">
									Shop by Ingredients
								</InputLabel>
								<Select
									multiple
									labelId="type-label"
									label="type"
									error={!!errors.productType}
									{...field}
								>
									{ingredients?.map(
										(ingredient, index: number) => (
											<MenuItem
												key={index}
												value={ingredient}
											>
												{ingredient}
											</MenuItem>
										)
									)}
								</Select>
								{!!errors.productType ? (
									<FormHelperText error>
										{errors.productType?.message}
									</FormHelperText>
								) : null}
							</FormControl>
						)
					}}
				/>

				{/* MRP Price */}
				<TextField
					variant="filled"
					type="number"
					{...register('mrpPrice', { required: 'MRP is required' })}
					error={!!errors.mrpPrice}
					helperText={errors.mrpPrice?.message}
					label="MRP Price"
					placeholder="Enter MRP Price here"
				/>

				{/* GST */}
				<TextField
					variant="filled"
					type="number"
					{...register('gst', { required: 'GST is required' })}
					error={!!errors.gst}
					helperText={errors.gst?.message}
					label="GST"
					placeholder="Enter GST here"
				/>

				{/* GST Code */}
				<TextField
					variant="filled"
					type="number"
					{...register('gstCode', {
						required: 'GST Code is required',
					})}
					error={!!errors.gstCode}
					helperText={errors.gstCode?.message}
					label="GST Code"
					placeholder="Enter GST Code here"
				/>

				{/* Selling Price */}
				<TextField
					variant="filled"
					type="number"
					{...register('sellingPrice')}
					error={!!errors.sellingPrice}
					helperText={errors.sellingPrice?.message}
					label="Selling Price"
					placeholder="Enter Selling Price here"
				/>

				{/* Offer Price */}
				<TextField
					variant="filled"
					type="number"
					{...register('offerPrice')}
					error={!!errors.offerPrice}
					helperText={errors.offerPrice?.message}
					label="Offer Price"
					placeholder="Enter Offer Price Code here"
				/>

				{/* Skin Type */}
				<Controller
					name="skinType"
					control={control}
					render={({ field, fieldState }) => {
						return (
							<FormControl variant="filled">
								<InputLabel id="skintype-label">
									Skin Type
								</InputLabel>
								<Select
									labelId="skintype-label"
									label="skintype"
									error={!!errors.skinType}
									{...field}
								>
									{skinTypes.map((type, index: number) => (
										<MenuItem key={index} value={type}>
											{type}
										</MenuItem>
									))}
								</Select>
								{!!errors.skinType ? (
									<FormHelperText error>
										{errors.skinType?.message}
									</FormHelperText>
								) : null}
							</FormControl>
						)
					}}
				/>

				{/* Gender Target */}
				<Controller
					name="genderTarget"
					control={control}
					render={({ field, fieldState }) => {
						return (
							<FormControl variant="filled">
								<InputLabel id="genderTarget-label">
									Gender Target
								</InputLabel>
								<Select
									labelId="genderTarget-label"
									label="genderTarget"
									error={!!errors.genderTarget}
									{...field}
								>
									{genders.map((type, index: number) => (
										<MenuItem key={index} value={type}>
											{type}
										</MenuItem>
									))}
								</Select>
								{!!errors.genderTarget ? (
									<FormHelperText error>
										{errors.genderTarget?.message}
									</FormHelperText>
								) : null}
							</FormControl>
						)
					}}
				/>

				{/* Customer Age Group */}
				<Controller
					name="customerAgeGroup"
					control={control}
					render={({ field, fieldState }) => {
						return (
							<FormControl variant="filled">
								<InputLabel id="ageGroup-label">
									Age Group
								</InputLabel>
								<Select
									labelId="ageGroup-label"
									label="ageGroup"
									error={!!errors.customerAgeGroup}
									{...field}
								>
									{ageGroups.map((type, index: number) => (
										<MenuItem key={index} value={type}>
											{type}
										</MenuItem>
									))}
								</Select>
								{!!errors.customerAgeGroup ? (
									<FormHelperText error>
										{errors.customerAgeGroup?.message}
									</FormHelperText>
								) : null}
							</FormControl>
						)
					}}
				/>

				{/* Description */}
				<TextField
					variant="filled"
					{...register('description')}
					error={!!errors.description}
					helperText={errors.description?.message}
					label="Description"
					placeholder="Enter description here"
					multiline
					minRows={5}
				/>

				{/* Direction */}
				<TextField
					variant="filled"
					{...register('directions')}
					error={!!errors.directions}
					helperText={errors.directions?.message}
					label="Direction"
					placeholder="Enter directions here"
					multiline
					minRows={5}
				/>

				{/* Recommended Uses */}
				<TextField
					variant="filled"
					{...register('recommendedUses')}
					error={!!errors.recommendedUses}
					helperText={errors.recommendedUses?.message}
					label="Recommended Uses"
					placeholder="Enter recommended uses here"
					multiline
					minRows={5}
				/>

				{/* Material Type Free */}
				<Controller
					name="materialTypeFree"
					control={control}
					render={({ field, fieldState }) => {
						return (
							<FormControl variant="filled">
								<InputLabel id="material-label">
									Material Type Free
								</InputLabel>
								<Select
									multiple
									labelId="material-label"
									label="material"
									error={!!errors.materialTypeFree}
									{...field}
								>
									{materials.map((type, index: number) => (
										<MenuItem key={index} value={type}>
											{type}
										</MenuItem>
									))}
								</Select>
								{!!errors.materialTypeFree ? (
									<FormHelperText error>
										{errors.materialTypeFree?.message}
									</FormHelperText>
								) : null}
							</FormControl>
						)
					}}
				/>

				{/* Special Ingredients */}
				<div>
					<hr className="my-5" />
					<div>
						<h1 className="text-primary text-left uppercase font-[600]">
							Special Ingredients
						</h1>
					</div>
					{/* Render the list of special ingredients */}
					<div>
						{specialIngredients.map((ingredient, index) => (
							<div key={index} className="my-4">
								<div className="flex justify-between">
									<span>Ingredient {index + 1}</span>
									<MdOutlineCancel
										onClick={() => deleteIng(index)}
										size={30}
									/>
								</div>
								<span className="text-primary font-[600]">
									{ingredient.ingredient}
								</span>
								<br />
								<span className="text-primary font-[600]">Description: </span>
								<span>{ingredient.desc}</span>
							</div>
						))}
					</div>

					{/* Input fields for new ingredient */}
					<div>
						<TextField
							variant="filled"
							label="Ingredient"
							placeholder="Enter ingredient name"
							multiline
							value={newspecialIngredient}
							onChange={(e) => setNewSpecialIngredient(e.target.value)}
							minRows={1}
							fullWidth
						/>
						<br />
						<TextField
							variant="filled"
							label="Description"
							placeholder="Enter description"
							multiline
							value={newspecialDescription}
							onChange={(e) => setNewSpecialDescription(e.target.value)}
							minRows={5}
							fullWidth
						/>
					</div>

					<div className="flex justify-center mt-4">
						<button
							className="bg-primary px-4 py-2 rounded-[10px] text-white"
							onClick={handleAddIngredient}
						>
							Add Ingredient
						</button>
					</div>

					<hr className="my-5" />
				</div>


				{/* Approved By */}
				<TextField
					variant="filled"
					{...register('approvedBy')}
					error={!!errors.approvedBy}
					helperText={errors.approvedBy?.message}
					label="Approved By"
					placeholder="Enter Approved by here"
				/>

				{/* Product Benefits */}
				<TextField
					variant="filled"
					{...register('productBenefits')}
					error={!!errors.productBenefits}
					helperText={errors.productBenefits?.message}
					label="Product Benefits"
					placeholder="Enter Product Benefits here"
					multiline
					minRows={5}
				/>

				{/* Special Features */}
				<TextField
					variant="filled"
					{...register('specialFeatures')}
					error={!!errors.specialFeatures}
					helperText={errors.specialFeatures?.message}
					label="Special Features"
					placeholder="Enter Special Features here"
					multiline
					minRows={5}
				/>

				{/* category*/}
				<Controller
					name="category"
					control={control}
					render={({ field, fieldState }) => {
						return (
							<FormControl variant="filled">
								<InputLabel id="material-label">
									Category
								</InputLabel>
								<Select
									multiple
									labelId="material-label"
									label="material"
									error={!!errors.category}
									{...field}
								>
									{category.map((type, index: number) => (
										<MenuItem key={index} value={type}>
											{type}
										</MenuItem>
									))}
								</Select>
								{!!errors.category ? (
									<FormHelperText error>
										{errors.category?.message}
									</FormHelperText>
								) : null}
							</FormControl>
						)
					}}
				/>

				{/* SEO Keywords */}
				<TextField
					variant="filled"
					{...register('keywords')}
					error={!!errors.keywords}
					helperText={errors.keywords?.message}
					label="SEO Keywords"
					placeholder="Enter Keywords separated by commas"
					minRows={5}
				/>

				<div className="flex gap-4 flex-wrap">
					{/* Staus */}
					<div className="flex flex-col">
						<InputLabel>Status</InputLabel>
						<Switch {...register('status')} />
					</div>
					{/* Recyclable */}
					<div>
						<InputLabel>Recyclable</InputLabel>
						<Switch {...register('recyclable')} />
					</div>
					{/* Trending */}
					<div>
						<InputLabel>Trending</InputLabel>
						<Switch {...register('trendingNow')} />
					</div>
					{/* BestSeller */}
					<div>
						<InputLabel>BestSeller</InputLabel>
						<Switch {...register('bestSeller')} />
					</div>
					{/* New Arrival */}
					<div>
						<InputLabel>New Arrival</InputLabel>
						<Switch {...register('newArrival')} />
					</div>
				</div>

				<div>
					{/* Photos */}
					<label className="text-[#24423A] text-[18px] font-medium">
						{' '}
						Share Photos:
					</label>
					<div className="flex flex-wrap gap-4 items-center">
						{image &&
							image.map((i, index) => (
								<div
									key={index}
									className="w-[100px] h-[100px] relative flex items-center justify-center border-[1px] border-[#808080]"
								>
									<div className="overflow-hidden">
										<Image
											width={100}
											height={100}
											src={i}
											quality={40}
											className="object-contain "
											alt="img"
										/>
									</div>
									<button
										className="w-[25px] h-[25px] absolute top-[5px] right-[5px] bg-white flex items-center justify-center rounded-full cursor-pointer"
										onClick={() => {
											setImage(
												image.filter((im) => im !== i)
											)
											const newFileArr = [
												...prodImageFiles,
											]
											newFileArr.splice(index, 1)
											setProdImageFiles(newFileArr)
										}}
									>
										<GrClose />
									</button>
								</div>
							))}
						<div className="w-[100px] h-[100px] cursor-pointer flex items-center justify-center">
							<label className="border-dashed border-[1px]  py-[6px] px-[12px] flex items-center justify-center w-full h-full border-primary cursor-pointer">
								<RiImageAddFill size={40} color="#24423A" />

								<input
									accept="image/*"
									id="contained-button-file"
									multiple
									type="file"
									onChange={handleUploadClick}
									className="hidden p-[5px] m-0"
								/>
							</label>
						</div>
					</div>
				</div>

				<div>
					<button className="w-full py-3 rounded-md bg-primary text-[25px] text-white font-bold">
						Submit
					</button>
				</div>
			</form>
		</div>
	)
}

export default AddProductForm

const skinTypes = ['Dry Skin', 'Oily Skin', 'Sensitive Skin', 'All Skin types']
const genders = ['Male', 'Female', 'Unisex']
const ageGroups = ['5+', '12+', '18+', '30+', '45+', '60+']
const materials = [
	'Paraben Free',
	'Sulphate Free',
	'Mineral Oil Free',
	'Silicon Free',
	'Formaldehyde Free',
	'Ammonia Free',
	'Hexane Free',
	'Due Free',
	'Synthetic color Free',
	'Artificial Fragrance Free',
	'Petroleum Free',
	'Dyes Free',
	'Organic',
	'Non GMO',
	'Vegan',
	'Eco-friendly',
	'Preservation free',
	'Test Item',
]
const category = [
	'Acne control',
	'Hairfall',
	'Dullness',
	'Dandruff',
	'Brightning',
	'Sun protection',
	'Anti ageing',
	'Dark spots',
]