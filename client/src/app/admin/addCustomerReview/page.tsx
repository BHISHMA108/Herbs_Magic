'use client'
import React, { useState } from 'react'
import { TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { useSelector } from 'react-redux';
import { RiImageAddFill } from 'react-icons/ri';
import { handleUploadClick } from '@/actions/handleImage';
import Image from 'next/image';
import { GrClose } from 'react-icons/gr';
import { useRouter } from 'next/navigation';
import { customerReviewType } from '@/types/types';
import { useQuery } from 'react-query';
import Modal from "@/components/Modal";
import { MdOutlineEdit } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";

const Page = () => {
    const { user } = useSelector((state: any) => state.auth);
    const [banner, setBanner] = useState<string>('');
    const [bannerFile, setBannerFile] = useState<File>();
    const { register, handleSubmit, reset, control, formState: { errors } } = useForm({
        defaultValues: {
          name: '',
          heading: '',
          description:'',
          review: 0
        }
      })
      const router = useRouter();
      
    const [isOpen, setIsOpen] = useState(false);
    const [deleteId, setDeleteId] = useState('');
      const {
          data: products,
          isLoading,
          refetch,
          isFetching,
      } = useQuery<customerReviewType[], Error>(
          ["customerReview"],
          async () => {
              let res = await axios.get("/api/aboutUs/");
              return res.data.allaboutUs;
          },
      );

      
    const onSubmit = async (data:any) => {
        try {
          const res = await axios.post("/api/generateURL", {fileName: data.heading+ "-" + data.name, fileType: bannerFile?.type, key: "CustomerFeedbacks"});
          const URL = res.data.URL;
          const putResponse = await axios.put(URL, bannerFile).then(async (result) => {
            const finalURL = URL.split('?');
            const config = {
              headers: {
                Authorization: `Bearer ${user}`,
              },
            };
            const response = await axios.post('/api/aboutUs',{data,banner: finalURL[0]}, config);
            toast.success("Feedback Posted Successfully!");
            reset();
            setBanner('');
            setBannerFile(undefined);
          })
            
          } catch (error) {
            toast.error('Internal Error!');
          }
        }

    const handleDeleteOffer = async () => {
      try {
          const config = {
            headers: {
              Authorization: `Bearer ${user}`,
            },
          };
          const response = await axios.delete(`/api/deleteaboutUs/${deleteId}`,config);
           
          if(response.status == 200){
              toast.success(response.data.message);
              refetch();
              setDeleteId('');
         
          } else {
              toast.error("Internal Server Error");
          }
        } catch (error) {
          toast.error('Internal Error!');
        }
        
      setIsOpen(false);
  }



    const handleUploadClick = async (e:any) => {
      const file = e.target.files[0];
      setBannerFile(file);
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
          .then((base64Image: any) => {
            setBanner(base64Image);
    
          })
          .catch((error) => {
              console.log(error);
          });
  };
    return(
        <div className="flex flex-col justify-center items-center mt-5 space-y-24">
          
            <div className="w-[50%] flex justify-center">
                <div className="w-full">
                    <form action="" onSubmit={handleSubmit(onSubmit)}>
                        <div className="text-center">
                            <h1 className="text-primary text-[20px] md:text-[30px] font-[700] mb-5">Add Customer Review</h1>
                        </div>
                        <label htmlFor="">Name</label>
                        <TextField className='' placeholder='Enter...' fullWidth variant='filled' {...register('name', { required: 'required' })} error={!!errors.name} helperText={errors.name?.message} />
                        <div className="my-5"></div>

                        <label htmlFor="">Heading</label>
                        <TextField className='' placeholder='Enter...' fullWidth variant='filled' {...register('heading', {required: 'required'})} error={!!errors.heading} helperText={errors.heading?.message} />
                        <div className="my-5"></div>


                        <label htmlFor="" className="mt-3">Description</label>
                        <TextField className='mb-2' placeholder='Enter the Answer...' variant='filled' fullWidth {...register('description', { required: 'required' })} multiline minRows={5} error={!!errors.description} helperText={errors.description?.message} />
                        <div className="my-5"></div>

                        <label htmlFor="" className="mt-3">Review out of 5</label>
                        <TextField 
  className='mb-2'
  placeholder='Enter...' 
  fullWidth 
  variant='filled' 
  {...register('review', {
    required: 'required',
    validate: value => {
      const numericValue = parseFloat(String(value));
      const isValidNumber = !isNaN(numericValue);
      const isWithinLimit = numericValue <= 5;
      return isValidNumber && isWithinLimit || 'Review must be a number less than or equal to 5';
    }
  })} 
  error={!!errors.review} 
  helperText={errors.review?.message} 
/>

<div className="my-5"></div>
<label htmlFor="" className="mt-5">dimension 200*200 for better result</label>
{banner ?
          <div className='flex justify-center items-top pl-5'> 
            <div className='flex justify-center items-center'>
              <Image width={200} height={200} src={banner} quality={40} className='h-[200px] w-[200px] object-contain text-center' alt='img' />
            </div>
            <button className='w-6 h-6 mt-8 ml-5 p-2' onClick={() => {setBanner(''); setBannerFile(undefined)}}><GrClose className=''/></button>
          </div>
        :
        <label className='border-dashed border-[1px] px-[12px] flex items-center justify-center w-full h-full border-primary cursor-pointer' >
          <RiImageAddFill size={40} color='#24423A'/>
          <input
              accept="image/*"
              id="contained-button-file"
              type="file"
              onChange={handleUploadClick}
              className='hidden p-[5px] m-0'
          />
        </label>
        }

                        <div className="my-5"></div>


                     
                        <div className="text-center  mx-5"> 
                            <button type="submit" className="bg-primary text-white px-6 py-3 rounded-[10px]">Submit</button>
                        </div>
                        <div className="my-5"></div>
                    </form>
                </div>
            </div>
            </div>
    )
}

export default Page;