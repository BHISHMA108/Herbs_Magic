'use client'
import { MdOutlineCloudUpload } from "react-icons/md";
import Image from "next/image";
import { FaSearch } from "react-icons/fa";
import { SetStateAction, useState } from "react";
import { Controller, useForm } from 'react-hook-form';
import { CouponFormValues } from "@/types/types";
import { FormControl, FormHelperText, InputLabel, MenuItem, Select, Switch, TextField } from '@mui/material';
import { DevTool } from "@hookform/devtools";
import { Producttype } from "@/types/types";
import { useQuery } from "react-query";
import axios from "axios";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import pic from "../../../../../public/images/sample-product-image.png"

interface DiscountData {
    moneyOff: boolean;
    percentageOff: boolean;
}
const Page = () => {
    const router = useRouter()
    const {user} = useSelector((state:any)=> state.auth)
    const [bannerImage, setImage] = useState('');
    const [applicableProducts, setApplicableProducts] = useState(['']);
 
    const {
        data: products,
        isLoading,
        isFetching,
    } = useQuery<Producttype[], Error>(
        ["products"],
        async () => {
            let res = await axios.get("/api/allProducts/");
            return res.data;
        },
    );

    const { register, handleSubmit, control, formState: { errors } } = useForm<CouponFormValues>({
        defaultValues: {
            couponTitle: '',
            schedule: {
                startDate: '',
                endDate: '',
            },
            targateAgeGroup: [],
            discountData: {
                moneyOff: false,
                percentageOff: false,
                discount: 0
            },
            setBudget: '',
            couponStatus: false,
        }
    })
    const [discountData, setDiscountData] = useState({
        moneyOff: false,
        percentageOff: false
    });

    const handleToggle = (option: string) => {
        setDiscountData((prevData) => ({
            moneyOff: option === 'moneyOff' ? !prevData.moneyOff : false,
            percentageOff: option === 'percentageOff' ? !prevData.percentageOff : false
        }));
    };

    
    const handleUploadClick = async (e:any) => {
        const file = e.target.files[0];

        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onloadend = () => {
                const base64Image = reader.result;
                resolve(base64Image);
            };

            reader.onerror = () => {
                reject(reader.error);
            };

            reader.readAsDataURL(file);
        })
        .then(async (base64Image: any) => {  
            setImage(base64Image);
        })
        .catch((error) => {
            console.log(error);
        });
    };
    const onSubmit = async (data:CouponFormValues) => {
        const productData = {bannerImage, applicableProducts, ...data};
        console.log(productData)
        try {
            const config = {
                headers: {
                   Authorization: `Bearer ${user}`,
                },
             };
            console.log(productData);
            const response = await axios.post('/api/offers/create',productData, config);
            console.log(response);
            toast.success('Coupon added successfully');
            router.push('/admin/inventory')
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log(error.status)
                console.error(error.response);
                toast.error(error.response?.data.error)
                // Do something with this error...
              } else {
                console.error(error);
              }
        }
    }


    return (
        <div className="md:px-[130px] my-10">
            <DevTool control={control} />
            <form onSubmit={handleSubmit(onSubmit)}>
            <div className="bg-white p-10 border-[rgba(0, 0, 0, 0.30)] border-[1px] border-solid rounded-[10px]">
                <div className="flex items-center">
                    <h1 className="text-[18px] font-[500]">Coupon Title - </h1>
                    {/* <input type="text" className="border-[1px] border-solid border-[rgba(0, 0, 0, 0.30)] rounded-[10px] w-[80%] ml-2 p-2"/> */}
                    <TextField variant='filled' className="flex justify-center rounded-[10px] w-[80%] ml-2 " {...register('couponTitle', { required: 'Coupon Title is required' })} error={!!errors.couponTitle} helperText={errors.couponTitle?.message} label='Coupon Title' placeholder='Enter Coupon Title here' />
                </div>
                <div className="md:flex items-center mt-10">
                    <h1 className="text-[18px] font-[500] mr-5">Set Schedule - </h1>
                    <p className="mr-3">Start Date</p>
                    <input type="date" className="border-[1px] rounded-[6px] p-2 border-solid border-[rgba(0, 0, 0, 0.30)]" {...register('schedule.startDate', {required: 'Start Date is required'})}/>
                    <p className="mx-5">End Date</p>
                    <input type="date" className="border-[1px] rounded-[6px] p-2 border-solid border-[rgba(0, 0, 0, 0.30)]" {...register('schedule.endDate', {required: 'End Date is required'})}/>
                </div>
                <div>
                    <h1 className="text-[18px] font-[500] mt-10">Banner Image - </h1>
                    {bannerImage 
                    ? 
                    <Image src={bannerImage} width={100} height={100} alt="Image" className="w-[960px] h-[400px] mt-5 object-contain"/>
                    :
                    <label className="w-[90%] h-[400px] border-[1px] rounded-[10px] border-solid border-[rgba(0, 0, 0, 0.30)] mt-5 flex items-center justify-center">
                        <div className="text-center">
                            <input
                                accept="image/*"
                                onChange={handleUploadClick}
                                id="contained-button-file"
                                type="file"
                                className='hidden p-[5px] m-0'
                            />
                            {/* <button type="button" className="mx-auto flex text-center items-center text-[#1DA772] px-3 py-2 border-[1px] rounded-full border-solid border-[#1DA772]"><MdOutlineCloudUpload size={22} className="mr-1 text-[#1DA772]" /> Upload</button> */}
                            <p className="flex items-center justify-center gap-1 text-[#1DA772] py-2 border-[1px] rounded-full border-solid border-[#1DA772]"><MdOutlineCloudUpload size={22} className="mr-1 text-[#1DA772]" />Upload</p>
                            <p className="text-[rgba(0, 0, 0, 0.30)] mt-3">Image should be of resolution</p>
                            <p className="text-[rgba(0, 0, 0, 0.30)]"> 1440 x 600 px</p>
                        </div>
                    </label>
                    }
                    
                </div>
            </div>
            <div className="flex items-center justify-center mt-10">
                <input type="text" name="" id="" placeholder="Search Product ID or name..." className="border-[1px] w-[100%] border-black bg-white rounded-full p-2 px-3"/>
                <button className="bg-[#1DA772] rounded-full w-[40px] h-[40px] flex items-center justify-center"><FaSearch size={20} className='text-white'/></button>
            </div>
            <table className="w-[100%] mt-5">
                {/* Table Heading */}
                <th className="bg-[#FFE0CC] rounded-t-[10px] grid grid-cols-[1fr_5fr_1fr_1fr_1fr] flex item-center text-center">
                    <td className="p-5 py-4">Select</td>
                    <td className="p-5 py-4">Product</td>
                    <td className="p-5 py-4">Id. No.</td>
                    <td className="p-5 py-4">Price</td>
                    <td className="p-5 py-4">Count</td>
                </th>
                {/* Table Row */}
                { products && products.map((product, index) => {
                    return(
                        <tr key={index} className="grid grid-cols-[1fr_5fr_1fr_1fr_1fr] text-center my-5">
                            <td className="flex items-center justify-center text-center"><input type="checkbox" onChange={(e) => {if(e.target.checked){ setApplicableProducts([product._id, ...applicableProducts])}}} className="w-[20px] h-[20px]"/></td>
                            <td className="px-5">
                                <div className="flex items-center gap-[40px]">
                                    {/* {
                                        product.image && product.image.imageData
                                        ?
                                        <Image src={product.image.imageData[0]} className="rounded-[10px]" width={230} height={100} alt="Image" />
                                        :
                                        <Image src={pic} className="rounded-[10px]" width={230} height={100} alt="Image" />
                                    } */}
                                    <div className="w-auto">
                                        <h1 className="text-left mb-2 w-[100%]"><span className="font-[600]">Name - </span>{product.productName.substring(0, 100)}</h1>
                                        <div className="flex"><span className="font-[600]">Type</span><span className="mx-2">-</span><p className=""> Facewash</p><span className="mx-3">&#8226;</span><span className="font-[600]">Domain</span><span className="mx-2">-</span><p className=""> Facecare</p></div>
                                    </div>
                                </div>
                            </td>
                            <td className="flex items-center justify-center text-center">{product.productID}</td>
                            <td className="flex items-center justify-center text-center">{product.mrpPrice}</td>
                            <td className="flex items-center justify-center text-center">24</td>
                         </tr>
                    )
                })

                }
                
                {/* <tr className="grid grid-cols-[1fr_5fr_1fr_1fr_1fr] text-center my-5">
                    <td className="flex items-center justify-center text-center"><input type="checkbox" className="w-[20px] h-[20px]"/></td>
                    <td className="px-5">
                        <div className="flex items-center justify-center gap-[40px]">
                            <Image src={'/images/banner-face-new.jpg'} className="rounded-[10px]" width={230} height={100} alt="Image" />
                            <div>
                                <h1 className="text-left mb-2">Diwali Special Offer bonanza coupon title name add here</h1>
                                <div className="flex"><span className="font-[600]">Type</span><span className="mx-2">-</span><p className=""> Facewash</p><span className="mx-3">&#8226;</span><span className="font-[600]">Domain</span><span className="mx-2">-</span><p className=""> Facecare</p></div>
                            </div>
                        </div>
                    </td>
                    <td className="flex items-center justify-center text-center">1409</td>
                    <td className="flex items-center justify-center text-center">599</td>
                    <td className="flex items-center justify-center text-center">24</td>
                    
                </tr> */}

                
            </table>
            
            <div className="bg-white p-10 border-[rgba(0, 0, 0, 0.30)] border-[1px] border-solid mt-10 rounded-[10px]">
                <div className="md:flex items-center">
                    <h1 className="text-[18px] font-[500]">Target Audience - </h1>
                    <Controller
                    name="targateAgeGroup"
                    control={control}
                    render={({ field, fieldState }) => {
                        return (
                            <FormControl variant="filled">
                                <InputLabel id='ageGroup-label'>Material Type Free</InputLabel>
                                <Select
                                    multiple
                                    labelId="ageGroup-label"
                                    label="ageGroup"
                                    error={!!errors.targateAgeGroup}
                                    {...field}
                                    className="w-[300px]"
                                >
                                    {ageGroups.map((type, index: number) => (
                                        <MenuItem key={index} value={type}>{type}</MenuItem>
                                    ))}
                                </Select>
                                {!!errors.targateAgeGroup ? (
                                    <FormHelperText error>
                                        {errors.targateAgeGroup?.message}
                                    </FormHelperText>
                                ) : null}
                            </FormControl>
                        )
                    }}
                />
                    
                </div>
                <div className="flex items-center mt-10">
            <h1 className="text-[18px] font-[500] mr-[50px]">Set Discount - </h1>
            <div className='flex flex-col'>
                <p className="mr-3">Money Off</p>
                <Switch
                    {...register('discountData.moneyOff')}
                    checked={discountData.moneyOff}
                    onChange={() => handleToggle('moneyOff')}
                />
            </div>
            <div className='flex flex-col'>
                <p className="mr-3">Percentage Off</p>
                <Switch
                    {...register('discountData.percentageOff')}
                    checked={discountData.percentageOff}
                    onChange={() => handleToggle('percentageOff')}
                />
            </div>
        </div>
                <div className="md:flex items-center mt-10">
                    <h1 className="text-[18px] font-[500] mr-[62px]">Set Budget - </h1>
                    <p className="mr-3">Budget Amount</p>
                    <input type="text" className="border-[1px] rounded-[6px] p-2 border-solid border-[rgba(0, 0, 0, 0.30)]" placeholder="Enter Amount" {...register('setBudget', {required: 'Budget is required'} )}/>

                    <p className="mr-3">Discount</p>
                    <input type="text" className="border-[1px] rounded-[6px] p-2 border-solid border-[rgba(0, 0, 0, 0.30)]" placeholder="Enter Amount" {...register('discountData.discount', {required: 'Budget is required'} )}/>
                </div>
                <div className="flex items-center mt-10">
                    <h1 className="text-[18px] font-[500] mr-[62px]">Coupon Status </h1>    
                    <Switch {...register('couponStatus')} />
                </div>
            </div>
            <div className="flex justify-center">
                <button type="submit" className="px-4 bg-[#1DA772] py-2 text-white rounded-full text-[20px] mt-5">Save Coupon</button>
            </div>
            </form>
        </div>
    )
}

const ageGroups = ['5+', '12+', '18+', '30+', '45+', '60+'];


export default Page;