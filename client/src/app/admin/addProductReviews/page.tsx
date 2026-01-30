'use client'
import { FormControl, FormHelperText, InputLabel, MenuItem, Select, Switch, TextField } from '@mui/material';
import { Controller, set, useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import axios from 'axios';
import { ReviewItemType } from '@/types/types';
import { useState } from 'react';
import { ImCancelCircle } from "react-icons/im";
import toast from 'react-hot-toast';
import {Rating} from '@mui/material';


export interface review {
    user_name: string,
    stars: number,
    headline: string,
    reviews: string
}

const Page = () => {
    const [faqs, setFAQs] = useState<review[]>([{user_name: '', stars: 5, headline: '', reviews: ''}]);
    const { register, handleSubmit, reset, control, formState: { errors } } = useForm<ReviewItemType>({
        defaultValues: {
          productName: '',
        }
      })

      const {data: products, isLoading, refetch, isFetching} = useQuery<string[]>(['products'], async () => {
        const response = await axios.get('/api/productNamesAll');
        return response.data.products;
      })


    const handleUserNameChange = (event: any, index: number) => {
        let { name, value } = event.target;
        let onChangeValue = [...faqs];
        onChangeValue[index].user_name = value;
        setFAQs(onChangeValue);
        console.log(faqs);
    };
    
    const handleHeadlineChange = (event: any, index: number) => {
        let { name, value } = event.target;
        let onChangeValue = [...faqs];
        onChangeValue[index].headline = value;
        setFAQs(onChangeValue);
    };

    const handleReviewChange = (event: any, index: number) => {
        let { name, value } = event.target;
        let onChangeValue = [...faqs];
        onChangeValue[index].reviews = value;
        setFAQs(onChangeValue);
    };
    
    const handleStarsChange = (event: any, index: number) => {
        let { name, value } = event.target;
        let onChangeValue = [...faqs];
        onChangeValue[index].stars = value;
        setFAQs(onChangeValue);
    };

    const handleAddFAQ = (e : any) => {
        e.preventDefault();
        setFAQs([...faqs, {user_name:'', stars: 5, headline: '', reviews: ''}]);
    }

    const handleRemoveFAQ = (index: number) => {
        const newArray = [...faqs];
        newArray.splice(index, 1);
        setFAQs(newArray);
    }

    const onSubmit = async (data: ReviewItemType) => {
        if(data.productName == ""){
            toast.error("Product Name not selected.");
            return;
        } else {
            const body = {productName: data.productName, reviews: faqs};
            const response = await axios.put('/api/addAdminProductReview', body);
            if(response.status == 200){
                console.log(response.data);
                setFAQs([{user_name: '', stars: 5, headline: '', reviews: ''}]);
                var s = ''
                if(response.data.message.length > 50){
                    s = '...';
                }
                toast.success(response.data.message.slice(0,50) + s);
                reset();
            } else {
                toast.error('Internal Server Error!');
            }
        }
        console.log(data.productName, faqs);
    }
    
    return (
        <div className='text-center mb-10'>
            <h1 className='text-[27px] font-[800] text-primary my-3'>Product Reviews Form</h1>
            <form action="" >
            <div className=''>
            <Controller
                        name="productName"
                        control={control}
                        render={({ field, fieldState }) => {
                            return (
                                <FormControl variant="filled">
                                    <InputLabel id='productName'>Select Product Name</InputLabel>
                                    <Select
                                        labelId="productName"
                                        label="productName"
                                        error={!!errors.productName}
                                        {...field}
                                        className="w-[300px]"
                                        placeholder='Select Product Name'
                                    >
                                        {products?.map((prod : string, index: number) => (
                                            <MenuItem key={index} value={prod}>{prod}</MenuItem>
                                        ))}
                                    </Select>
                                    {!!errors.productName ? (
                                        <FormHelperText error>
                                            {errors.productName?.message}
                                        </FormHelperText>
                                    ) : null}
                                </FormControl>
                            )
                        }}
                    />
            </div>

            {/* FAQ Multiple Input Field */}
            <div>
                {
                    faqs.map((faq, index) => {
                        return(
                            <div className='relative my-5' key={index}>
                                <h1 className='text-primary font-[700]'>Review {index + 1}</h1>
                                <div className='flex justify-center relative'>
                                    <TextField label='User Name' className='w-[60%]' name='user_name' value={faq.user_name} onChange={(event) => {handleUserNameChange(event, index)}} placeholder='Enter User Name' />
                                    <ImCancelCircle size={20} onClick={() => handleRemoveFAQ(index)} className='cursor-pointer absolute right-[10%]' />    
                                </div>
                                <div className='my-2'></div>
                                <TextField label='Headline' className='w-[60%]' name='question' value={faq.headline} onChange={(event) => {handleHeadlineChange(event, index)}} placeholder='Enter Review Headline' />
                                <div className='my-2'></div>
                                <TextField label='Review' multiline className='w-[60%]' minRows={3} name='answer' value={faq.reviews} onChange={(event) => {handleReviewChange(event, index)}} placeholder='Enter Review Body' />
                                <div className='my-2'>
                                    <Rating className='' defaultValue={5} precision={0.5} size='large' onClick={(e) => {handleStarsChange(e, index)}} />
                                </div>
                                {/* <button onClick={() => handleRemoveFAQ(index)} className='bg-primary px-4 py-2 rounded-[10px] text-white'></button> */}
                                <hr />
                            </div>
                        )
                    })
                }
            </div>
            <div>
                <button onClick={(e) => handleAddFAQ(e)} className='bg-bg-dark mt-2 px-4 py-2 rounded-[10px] border-primary border-[1px]'>Add Another Review</button>
            </div>
            <div className='mt-4'>
                <button type='submit' onClick={handleSubmit(onSubmit)} className='bg-primary w-[50%] text-white py-3 rounded-[10px] font-[600] text-[20px]'>SUBMIT</button>
            </div>
            </form>
        </div>
    )
}

export default Page;