'use client'
import { ProductDomaintype, ProductFormValues, ProductTypetype, Producttype } from '@/types/types';
import React, { useState, useEffect, useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { DevTool } from "@hookform/devtools";
import { FormControl, FormHelperText, InputLabel, LinearProgress, MenuItem, Select, Switch, TextField } from '@mui/material';
import { RiImageAddFill } from 'react-icons/ri';
import { GrClose } from 'react-icons/gr';
import Image from 'next/image';
import { getInitials } from '@/actions/getInitials';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { MdOutlineCancel } from "react-icons/md";
import { useQuery } from 'react-query';


interface AddProductFormProps {
    types: ProductTypetype[]
    domains: ProductDomaintype[]
    product: Producttype
}
interface Section{
    ingredient: string | React.ReactNode;
    desc: string;
}
interface ingredients {
    image: string
}

const UpdateProductForm: React.FC<AddProductFormProps> = ({ types, domains, product }) => {

    const { user } = useSelector((state: any) => state.auth);
    const router = useRouter();


    const [productIngredients, setProductIngredients] = useState<string[]>([]);
    const [newIng, setnewIng] = useState<string[]>([]);
    const [newIngFiles, setnewIngFiles] = useState<File[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [image, setImage] = useState<string[]>([]);
    const [newprodImage, setprodImage] = useState<string[]>([]);
    const [newprodFiles, setnewprodFiles] = useState<File[]>([]);

    const { register, handleSubmit, control, formState: { errors }, reset } = useForm<ProductFormValues>(); // Added 'reset'

    useEffect(() => {
        if (product) {

            const initialImageUrls = product.image?.flatMap(imgDoc => imgDoc.imageData || []) || [];
            setImage(initialImageUrls);

            setProductIngredients(product.productIngredients || []);

            // Use reset to populate form fields once product data is available
            reset({
                productName: product.productName || '',
                productType: product.productType?._id || '',
                productDomain: product.productDomain?._id || '',
                mrpPrice: String(product.mrpPrice || 0),
                gst: String(product.gst || 0),
                gstCode: String(product.gstCode || ''),
                sellingPrice: String(product.sellingPrice ?? ''),
                offerPrice: String(product.offerPrice ?? ''),
                skinType: product.skinType || '',
                productBenefits: product.productBenefits || '',
                specialIngredients: product.specialIngredients,
                materialTypeFree: product.materialTypeFree || [],
                genderTarget: product.genderTarget || '',
                directions: product.directions || '',
                description: product.description || '',
                customerAgeGroup: product.customerAgeGroup || '',
                recommendedUses: product.recommendedUses || '',
                specialFeatures: product.specialFeatures || '',
                approvedBy: product.approvedBy || '',
                recyclable: product.recyclable || false,
                status: product.status || false,
                trendingNow: product.trendingNow || false,
                newArrival: product.newArrival === undefined ? true : product.newArrival,
                bestSeller: product.bestSeller || false,
                category: product.category || [],
                ingredients: product.ingredients || []
            });
        }
    }, [product, reset]);

    const {
        data: ingredients,
    } = useQuery<string[]>(
        ["ingredients"],
        async () => {
            let res = await axios.get("/api/ingredients/");
            return res.data.ingredients;
        },
        { staleTime: 300000 }
    );

const sections: Section[] = useMemo(() => {
  if (!Array.isArray(product.specialIngredients)) return [];
  return product.specialIngredients.map((item) => ({
    ingredient: item.ingredient,
    desc: item.desc,
  }));
}, [product.specialIngredients]);

const [localSections, setLocalSections] = useState(sections);

// Update local state when the source data changes
useEffect(() => {
  setLocalSections(sections);
}, [sections]);

    // Helper to read file as Base64
    const readFileAsBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = (error) => reject(error);
            reader.readAsDataURL(file);
        });
    }

    // Handle new ingredient image selection
    const handleIngImageClick = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;
        const file = e.target.files[0];
        const fileIndex = newIng.length; // Index for the new preview/file

        // Store file and add placeholder preview immediately
        setnewIngFiles(prevFiles => [...prevFiles, file]);
        setnewIng(prevPreviews => [...prevPreviews, '']); // Placeholder

        try {
            const base64Image = await readFileAsBase64(file);
            // Update the specific placeholder with the actual preview
            setnewIng(prevPreviews => {
                const updatedPreviews = [...prevPreviews];
                updatedPreviews[fileIndex] = base64Image;
                return updatedPreviews;
            });
        } catch (error) {
            console.error("Error reading ingredient file:", error);
            toast.error("Could not read ingredient image file.");
            // Clean up if reading fails
            setnewIngFiles(prev => prev.filter((_, i) => i !== fileIndex));
            setnewIng(prev => prev.filter((_, i) => i !== fileIndex));
        }
        // Reset file input value to allow selecting the same file again
        e.target.value = '';
    };

    // const deleteIngImage = (index1: number) => {
    //     const newList = [...productIngredients];
    //     newList.map((pr, index) => {
    //         if(index1 === index){
    //             pr = "";
    //         }
    //     })
    //     setProductIngredients(newList);
    // }

    // Handle new product image selection (supports multiple)
    const handleUploadClick = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;

        const files = Array.from(e.target.files);
        const currentFileCount = newprodFiles.length;
        const previewsToAdd: string[] = Array(files.length).fill(''); // Placeholders
        const filesToAdd: File[] = files;

        // Add placeholders and files first
        setprodImage(prev => [...prev, ...previewsToAdd]);
        setnewprodFiles(prev => [...prev, ...filesToAdd]);

        // Generate previews asynchronously
        files.forEach(async (file, index) => {
            const targetIndex = currentFileCount + index;
            try {
                const base64Image = await readFileAsBase64(file);
                setprodImage(prevPreviews => {
                    const updatedPreviews = [...prevPreviews];
                    if (targetIndex < updatedPreviews.length) { // Check index bounds
                        updatedPreviews[targetIndex] = base64Image;
                    }
                    return updatedPreviews;
                });
            } catch (error) {
                console.error(`Error reading product file ${index}:`, error);
                toast.error(`Could not read product image file ${index + 1}.`);
                // Optionally handle error state for this preview
            }
        });
        // Reset file input value
        e.target.value = '';
    };

    // Add ingredient button
    const handleAddIngredient = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        document.getElementById('ingredient-upload-input')?.click();
        console.log("Add ingredient clicked, triggering file input.");
    }

    // --- Delete Functions ---
    const deleteIng = (index: number) => { // Deletes an EXISTING ingredient URL
        setProductIngredients(prev => prev.filter((_, i) => i !== index));
    }

    const deleteNewIng = (index: number) => { // Deletes a NEW ingredient being added
        setnewIng(prev => prev.filter((_, i) => i !== index));
        setnewIngFiles(prev => prev.filter((_, i) => i !== index));
    }

    const deleteExistingProdImage = (index: number) => { // Deletes an EXISTING product image URL
        setImage(prev => prev.filter((_, i) => i !== index));
    }

    const deleteNewProdImage = (index: number) => { // Deletes a NEW product image being added
        setprodImage(prev => prev.filter((_, i) => i !== index));
        setnewprodFiles(prev => prev.filter((_, i) => i !== index));
    }

    // --- Form Submission Logic ---
    const onSubmit = async (data: ProductFormValues) => {
        setIsLoading(true);

        if (!user) {
            toast.error("Authentication error. Please log in.");
            setIsLoading(false);
            return;
        }

        // --- S3 Upload Helper Functions ---
        const uploadToS3 = async (file: File, keyPrefix: string, index: number, type: 'prod' | 'ing'): Promise<string> => {
            const fileName = `${data.productName}-${type}-${Date.now()}-${index}`; // Unique filename
            const key = `${keyPrefix}/${fileName}`;
            try {
                // 1. Get pre-signed PUT URL from your backend
                const res = await axios.post("/api/generateURL", { fileName: fileName, fileType: file.type, key: key });
                const uploadUrl = res.data.URL;

                // 2. PUT the file to S3 using the pre-signed URL
                await axios.put(uploadUrl, file, { headers: { 'Content-Type': file.type } });

                // 3. Return the final object URL (without query params)
                const finalUrl = uploadUrl.split('?')[0];
                return finalUrl;
            } catch (error) {
                console.error(`Error uploading ${type} image ${index} to S3:`, error);
                throw new Error(`Failed to upload ${type} image ${index + 1}`); // Propagate error
            }
        }

        // try {
        //     const config = {
        //         headers: {
        //            Authorization: `Bearer ${user}`,
        //         },
        //      };
        //     const response = await axios.put('/api/product',productData, config)
        //     toast.success('Product updated successfully')
        //     router.push('/admin/inventory')
        //     setIsLoading(false)
        // } catch (error) {
        //     setIsLoading(false)
        //     if (axios.isAxiosError(error)) {
        //         console.log(error.status)
        //         console.error(error.response);
        //         toast.error(error.response?.data.error)
        //         // Do something with this error...
        //       } else {
        //         console.error(error);
        //       }
        // }

        const uploadImages = async (imageFiles: File[], keyPrefix: string, type: 'prod' | 'ing'): Promise<string[] | null> => {
            const signedUrls: string[] = [];
            for (let i = 0; i < imageFiles.length; i++) {
                try {
                    const signedUrl = await uploadToS3(imageFiles[i], keyPrefix, i, type);
                    signedUrls.push(signedUrl);
                } catch (error) {
                    toast.error((error as Error).message || `Failed to upload image ${i + 1}.`);
                    return null;
                }
            }
            return signedUrls;
        }

        try {
            // 1. Upload NEW Ingredient Images to S3
            const newIngredientImageUrlsResult = await uploadImages(newIngFiles, `products/${data.productName}/ingredients`, 'ing');
            if (newIngredientImageUrlsResult === null) { // Stop if upload failed
                setIsLoading(false);
                return;
            }
            const finalIngredientImageUrls = [...productIngredients, ...newIngredientImageUrlsResult];

            // 2. Upload NEW Product Images to S3
            const newProductImageUrlsResult = await uploadImages(newprodFiles, `products/${data.productName}`, 'prod');
            if (newProductImageUrlsResult === null) { // Stop if upload failed
                setIsLoading(false);
                return;
            }
            const finalProductImageUrls = [...image, ...newProductImageUrlsResult]; // Combine kept + new

            // --- Prepare Data Payload for Backend ---
            const productDataForUpdate = {
                _id: product._id, // Crucial: ID of the product to update
                ...data,
                mrpPrice: Number(data.mrpPrice),
                gst: Number(data.gst),
                sellingPrice: data.sellingPrice ? Number(data.sellingPrice) : undefined,
                offerPrice: data.offerPrice ? Number(data.offerPrice) : undefined,
                image: finalProductImageUrls,
                productIngredients: finalIngredientImageUrls,
                specialIngredients: localSections, 
            };

            // --- Send PUT Request to Backend ---
            const config = {
                headers: {
                    Authorization: `Bearer ${user}`, // Auth token
                    'Content-Type': 'application/json',
                },
            };

            await axios.put('/api/product', productDataForUpdate, config);

            toast.success('Product updated successfully');
            router.push('/admin/inventory');

        } catch (error) {
            console.error("Error during product update process:", error);
            if (axios.isAxiosError(error)) {
                console.error("Axios error response:", error.response?.data);
                toast.error(error.response?.data?.error || `Update failed: ${error.message}`);
            } else {
                toast.error('An unexpected error occurred during update.');
            }
        } finally {
            setIsLoading(false);
        }
    }


    return (
        <div className='w-full flex justify-center '>
            {/* Loading Indicator */}
            <div className='fixed top-[70px] left-0 right-0 w-full h-[4px] z-[2000]'>
                {isLoading && (
                    <LinearProgress sx={{
                        backgroundColor: '#EAEEB9',
                        '& .MuiLinearProgress-bar': {
                            backgroundColor: '#24423A'
                        }
                    }} />)}
            </div>
            {/* React Hook Form Dev Tools */}
            <DevTool control={control} />

            {/* Form Element */}
            <form className='max-w-[1300px] flex flex-col my-3 gap-4 w-[90%]' onSubmit={handleSubmit(onSubmit)} noValidate>

                {/* === Form Fields === */}

                {/* Product Name */}
                <TextField variant='filled'{...register('productName', { required: 'Product Name is required' })} error={!!errors.productName} helperText={errors.productName?.message} label='Product Name' placeholder='Enter Product Name here' />

                {/* Product Domain */}
                <Controller
                    name="productDomain"
                    rules={{ required: 'Product Domain is required' }}
                    control={control}
                    defaultValue="" 
                    render={({ field }) => ( 
                        <FormControl variant="filled" error={!!errors.productDomain}>
                            <InputLabel id='domain-label'>Product Domain</InputLabel>
                            <Select labelId="domain-label" label="domain" {...field}>
                                {domains.map((domain) => (
                                    <MenuItem key={domain._id} value={domain._id}>{domain.name}</MenuItem>
                                ))}
                            </Select>
                            {errors.productDomain && <FormHelperText>{errors.productDomain.message}</FormHelperText>}
                        </FormControl>
                    )}
                />

                {/* Product Type */}
                <Controller
                    name="productType"
                    rules={{ required: 'Product Type is required' }}
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                        <FormControl variant="filled" error={!!errors.productType}>
                            <InputLabel id='type-label'>Product Type</InputLabel>
                            <Select labelId="type-label" label="type" {...field}>
                                {types.map((type) => (
                                    <MenuItem key={type._id} value={type._id}>{type.name}</MenuItem>
                                ))}
                            </Select>
                            {errors.productType && <FormHelperText>{errors.productType.message}</FormHelperText>}
                        </FormControl>
                    )}
                />

                {/* === Ingredients Image Section === */}
                <div>
                    <hr className='my-5' />
                    <h1 className='text-primary text-center uppercase font-[600]'>Ingredients Section</h1>

                    {/* Display Existing Ingredients */}
                    {productIngredients.map((ingUrl, index) => (
                        <div key={`existing-ing-${index}`} className='border p-2 my-2 rounded'>
                            <div className='flex justify-between items-center mb-1'>
                                <h2 className='text-sm font-medium'>Ingredient {index + 1}</h2>
                                <button type="button" onClick={() => deleteIng(index)} className="text-red-500 hover:text-red-700 p-1">
                                    <MdOutlineCancel size={24} />
                                </button>
                            </div>
                            <div className='flex justify-center'>
                                <Image src={ingUrl} alt={`Ingredient ${index + 1}`} width={100} height={100} className="object-contain border" />
                            </div>
                        </div>
                    ))}

                    {/* Display New Ingredient Previews */}
                    {newIng.map((preview, index) => (
                        <div key={`new-ing-${index}`} className='border p-2 my-2 rounded bg-green-50'>
                            <div className='flex justify-between items-center mb-1'>
                                <h2 className='text-sm font-medium'>New Ingredient {productIngredients.length + index + 1}</h2>
                                <button type="button" onClick={() => deleteNewIng(index)} className="text-red-500 hover:text-red-700 p-1">
                                    <MdOutlineCancel size={24} />
                                </button>
                            </div>
                            <div className='cursor-pointer my-2 flex items-center justify-center'>
                                {preview ? (
                                    <Image src={preview} alt={`New Ing ${index + 1} Preview`} width={100} height={100} className="object-contain border" />
                                ) : (
                                    // Placeholder while loading preview or if adding without preview first
                                    <div className="w-[100px] h-[100px] border border-dashed flex items-center justify-center text-gray-400">
                                        <RiImageAddFill size={40} color='#24423A' />
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {/* "Add Ingredient" Button & Hidden File Input */}
                    <div className='flex justify-center mt-4'>
                        {/* This button now triggers the hidden input */}
                        <button type='button' className='bg-primary px-4 py-2 rounded-[10px] text-white hover:bg-primary-dark' onClick={handleAddIngredient}>
                            Add Ingredient Image
                        </button>
                        <input
                            id="ingredient-upload-input"
                            accept="image/*"
                            type="file"
                            onChange={handleIngImageClick}
                            className='hidden' 
                        />
                    </div>
                    <hr className='my-5' />
                </div>


                {/* Shop By Ingredients Dropdown */}
                <Controller
                    name="ingredients" 
                    control={control}
                    defaultValue={[]} 
                    render={({ field }) => (
                        <FormControl variant="filled" error={!!errors.ingredients}>
                            <InputLabel id='shop-by-ing-label'>Shop by Ingredients</InputLabel>
                            <Select
                                multiple
                                labelId="shop-by-ing-label"
                                label="Shop by Ingredients"
                                {...field}
                                renderValue={(selected) => (selected as string[]).join(', ')}
                            >
                                {ingredients?.map((ingName) => (
                                    <MenuItem key={ingName} value={ingName}>{ingName}</MenuItem>
                                ))}
                            </Select>
                            {errors.ingredients && <FormHelperText>{errors.ingredients.message}</FormHelperText>}
                        </FormControl>
                    )}
                />

                {/* === Price and GST Fields === */}
                {/* MRP Price */}
                <TextField variant='filled' type='number' {...register('mrpPrice', { required: 'MRP is required' })} error={!!errors.mrpPrice} helperText={errors.mrpPrice?.message} label='MRP Price' placeholder='Enter MRP Price here' />

                {/* GST */}
                <TextField variant='filled' type='number' {...register('gst', { required: 'GST is required' })} error={!!errors.gst} helperText={errors.gst?.message} label='GST' placeholder='Enter GST here' />

                {/* GST Code */}
                <TextField variant='filled' type='number' {...register('gstCode', { required: 'GST Code is required' })} error={!!errors.gstCode} helperText={errors.gstCode?.message} label='GST Code' placeholder='Enter GST Code here' />

                {/* Selling Price */}
                <TextField variant='filled' type='number' {...register('sellingPrice')} error={!!errors.sellingPrice} helperText={errors.sellingPrice?.message} label='Selling Price' placeholder='Enter Selling Price here' />

                {/* Offer Price */}
                <TextField variant='filled' type='number' {...register('offerPrice')} error={!!errors.offerPrice} helperText={errors.offerPrice?.message} label='Offer Price' placeholder='Enter Offer Price Code here' />


                {/* === Select Dropdowns === */}
                <Controller name="skinType" control={control} defaultValue="" rules={{ required: 'Skin Type is required' }} render={({ field }) => (
                    <FormControl variant="filled" error={!!errors.skinType}>
                        <InputLabel id='skintype-label'>Skin Type</InputLabel>
                        <Select labelId="skintype-label" label="Skin Type" {...field}>
                            {skinTypes.map((type) => <MenuItem key={type} value={type}>{type}</MenuItem>)}
                        </Select>
                        {errors.skinType && <FormHelperText>{errors.skinType.message}</FormHelperText>}
                    </FormControl>
                )} />
                <Controller name="genderTarget" control={control} defaultValue="" rules={{ required: 'Gender Target is required' }} render={({ field }) => (
                    <FormControl variant="filled" error={!!errors.genderTarget}>
                        <InputLabel id='genderTarget-label'>Gender Target</InputLabel>
                        <Select labelId="genderTarget-label" label="Gender Target" {...field}>
                            {genders.map((type) => <MenuItem key={type} value={type}>{type}</MenuItem>)}
                        </Select>
                        {errors.genderTarget && <FormHelperText>{errors.genderTarget.message}</FormHelperText>}
                    </FormControl>
                )} />
                <Controller name="customerAgeGroup" control={control} defaultValue="" render={({ field }) => (
                    <FormControl variant="filled" error={!!errors.customerAgeGroup}>
                        <InputLabel id='ageGroup-label'>Age Group (Optional)</InputLabel>
                        <Select labelId="ageGroup-label" label="Age Group" {...field}>
                            <MenuItem value=""><em>None</em></MenuItem>
                            {ageGroups.map((type) => <MenuItem key={type} value={type}>{type}</MenuItem>)}
                        </Select>
                        {errors.customerAgeGroup && <FormHelperText>{errors.customerAgeGroup.message}</FormHelperText>}
                    </FormControl>
                )} />

                {/* === Text Areas === */}
                {/* Description */}
                <TextField variant='filled' {...register('description')} error={!!errors.description} helperText={errors.description?.message} label='Description' placeholder='Enter description here' multiline minRows={5} />

                {/* Direction */}
                <TextField variant='filled' {...register('directions')} error={!!errors.directions} helperText={errors.directions?.message} label='Direction' placeholder='Enter directions here' multiline minRows={5} />

                {/* Recommended Uses */}
                <TextField variant='filled' {...register('recommendedUses')} error={!!errors.recommendedUses} helperText={errors.recommendedUses?.message} label='Recommended Uses' placeholder='Enter recommended uses here' multiline minRows={5} />

                {/* Product Benefits */}
                <TextField variant='filled' {...register('productBenefits')} error={!!errors.productBenefits} helperText={errors.productBenefits?.message} label='Product Benefits' placeholder='Enter Product Benefits here' multiline minRows={5} />

                {/* Special Features */}
                <TextField variant='filled' {...register('specialFeatures')} error={!!errors.specialFeatures} helperText={errors.specialFeatures?.message} label='Special Features' placeholder='Enter Special Features here' multiline minRows={5} />


                {/* === Multi-Select Dropdowns === */}
                <Controller name="materialTypeFree" control={control} defaultValue={[]} render={({ field }) => (
                    <FormControl variant="filled" error={!!errors.materialTypeFree}>
                        <InputLabel id='material-label'>Material Type Free (Optional)</InputLabel>
                        <Select multiple labelId="material-label" label="Material Type Free" {...field} renderValue={(selected) => (selected as string[]).join(', ')}>
                            {materials.map((type) => <MenuItem key={type} value={type}>{type}</MenuItem>)}
                        </Select>
                        {errors.materialTypeFree && <FormHelperText>{errors.materialTypeFree.message}</FormHelperText>}
                    </FormControl>
                )} />
                <Controller name="category" control={control} defaultValue={[]} render={({ field }) => (
                    <FormControl variant="filled" error={!!errors.category}>
                        <InputLabel id='category-label'>Category (Optional)</InputLabel>
                        <Select multiple labelId="category-label" label="Category" {...field} renderValue={(selected) => (selected as string[]).join(', ')}>
                            {category.map((type) => <MenuItem key={type} value={type}>{type}</MenuItem>)}
                        </Select>
                        {errors.category && <FormHelperText>{errors.category.message}</FormHelperText>}
                    </FormControl>
                )} />

                {/* Special Ingredients */}

                <TextField
  variant="filled"
  multiline
  minRows={3}
  value={localSections.map(section => `${section.ingredient}: ${section.desc}`).join(', ')}
  onChange={(e) => {
    const inputText = e.target.value;
    const sectionPairs = inputText.split(', ');

    const updatedSections = sectionPairs.map(pair => {
      const [ingredient, desc] = pair.split(': ');
      return {
        ingredient: ingredient || '',
        desc: desc || '',
      };
    });

    setLocalSections(updatedSections);
    // onSectionsChange(updatedSections);
  }}
  label="Special Ingredients"
  placeholder="Enter Special Ingredients here"
  error={!!errors.specialIngredients}
  helperText={errors.specialIngredients?.message}
/>

                {/* Approved By */}
                <TextField variant='filled' {...register('approvedBy')} error={!!errors.approvedBy} helperText={errors.approvedBy?.message} label='Approved By' placeholder='Enter Approved by here' />


                {/* === Switches (Boolean Flags) using Controller === */}
                <div className='flex flex-wrap gap-x-6 gap-y-2 border p-3 rounded'>
                    <FormControl component="fieldset" variant="standard">
                        <div className='flex flex-wrap gap-x-6 gap-y-2'>
                            <label className='flex items-center gap-1 cursor-pointer'>
                                <Controller name="status" control={control} render={({ field }) => <Switch {...field} checked={!!field.value} />} />
                                <span>Active Status</span>
                            </label>
                            <label className='flex items-center gap-1 cursor-pointer'>
                                <Controller name="recyclable" control={control} render={({ field }) => <Switch {...field} checked={!!field.value} />} />
                                <span>Recyclable</span>
                            </label>
                            <label className='flex items-center gap-1 cursor-pointer'>
                                <Controller name="trendingNow" control={control} render={({ field }) => <Switch {...field} checked={!!field.value} />} />
                                <span>Trending</span>
                            </label>
                            <label className='flex items-center gap-1 cursor-pointer'>
                                <Controller name="bestSeller" control={control} render={({ field }) => <Switch {...field} checked={!!field.value} />} />
                                <span>Best Seller</span>
                            </label>
                            <label className='flex items-center gap-1 cursor-pointer'>
                                <Controller name="newArrival" control={control} render={({ field }) => <Switch {...field} checked={!!field.value} />} />
                                <span>New Arrival</span>
                            </label>
                        </div>
                    </FormControl>
                </div>


                {/* === Product Photos Section === */}
                <div className="mt-4">
                    <label className='block text-[#24423A] text-[18px] font-medium mb-2'> Product Photos:</label>
                    <div className='flex flex-wrap gap-4 items-center p-3 border rounded'>
                        {/* Display Existing Images */}
                        {image.map((imageUrl, index) => (
                            <div key={`existing-prod-${index}`} className='w-[100px] h-[100px] relative border'>
                                <Image width={100} height={100} src={imageUrl} quality={40} className='object-contain' alt={`Existing Product ${index + 1}`} />
                                <button
                                    type="button"
                                    className='w-[25px] h-[25px] absolute top-[2px] right-[2px] bg-white/70 hover:bg-white flex items-center justify-center rounded-full cursor-pointer text-red-600'
                                    onClick={() => deleteExistingProdImage(index)}
                                >
                                    <GrClose />
                                </button>
                            </div>
                        ))}
                        {/* Display New Image Previews */}
                        {newprodImage.map((previewUrl, index) => (
                            <div key={`new-prod-${index}`} className='w-[100px] h-[100px] relative border border-green-400'>
                                <Image width={100} height={100} src={previewUrl} quality={40} className='object-contain' alt={`New Product ${index + 1} Preview`} />
                                <button
                                    type="button"
                                    className='w-[25px] h-[25px] absolute top-[2px] right-[2px] bg-white/70 hover:bg-white flex items-center justify-center rounded-full cursor-pointer text-red-600'
                                    onClick={() => deleteNewProdImage(index)} 
                                >
                                    <GrClose />
                                </button>
                            </div>
                        ))}
                        {/* Add Image Upload Trigger */}
                        <label htmlFor="product-image-upload-input" className='w-[100px] h-[100px] cursor-pointer flex items-center justify-center border-dashed border-[1px] border-primary hover:bg-gray-50'>
                            <RiImageAddFill size={40} color='#24423A' />
                            {/* Hidden Actual File Input */}
                            <input
                                id="product-image-upload-input" 
                                accept="image/*"
                                multiple
                                type="file"
                                onChange={handleUploadClick}
                                className='hidden'
                            />
                        </label>
                    </div>
                </div>


                {/* === Submit Button === */}
                <div className='mt-6'>
                    <button
                        type='submit'
                        disabled={isLoading} 
                        className='w-full py-3 rounded-md bg-primary text-[25px] text-white font-bold hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed'
                    >
                        {isLoading ? 'Updating...' : 'Update Product'}
                    </button>
                </div>

            </form>
        </div>
    )
}

export default UpdateProductForm;

// Constants (Keep as is)
const skinTypes = ['Dry Skin', 'Oily Skin', 'Sensitive Skin', 'All Skin types'];
const genders = ['Male', 'Female', 'Unisex'];
const ageGroups = ['5+', '12+', '18+', '30+', '45+', '60+'];
const materials = ['Paraben Free', 'Sulphate Free', 'Mineral Oil Free', 'Silicon Free', 'Formaldehyde Free', 'Ammonia Free', 'Hexane Free', 'Due Free', 'Synthetic color Free', 'Artificial Fragrance Free', 'Petroleum Free'];
const category = ['Acne control', 'Hairfall', 'Dullness', 'Dandruff', 'Brightning', 'Sun protection', 'Anti ageing', 'Dark spots'];