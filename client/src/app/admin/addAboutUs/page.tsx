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
import page from '@/app/admin/addCustomerReview/page'

const Page = () => {
    const { user } = useSelector((state: any) => state.auth);
    const [banner, setBanner] = useState<string>('');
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
            const config = {
              headers: {
                Authorization: `Bearer ${user}`,
              },
            };
            const response = await axios.post('/api/aboutUs',{data,banner:banner}, config);
            toast.success(response.data.message);
            reset();
            setBanner('');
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
    return (
      <div className="flex flex-col justify-center items-center mt-5 space-y-24">
        {/* <div className="w-[50%] flex justify-center">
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
      const numericValue = parseFloat(value);
      const isValidNumber = !isNaN(numericValue);
      const isWithinLimit = numericValue <= 5;
      return isValidNumber && isWithinLimit || 'Review must be a number less than or equal to 5';
    }
  })} 
  error={!!errors.review} 
  helperText={errors.review?.message} 
/>



{banner ?
          <div className='flex justify-center items-top pl-5'> 
            <div className='flex justify-center items-center'>
              <Image width={200} height={200} src={banner} quality={40} className='h-[200px] w-[200px] object-contain text-center' alt='img' />
            </div>
            <button className='w-6 h-6 mt-8 ml-5 p-2' onClick={() => {setBanner('');}}><GrClose className=''/></button>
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


                     
                        <div className="text-center mt-5"> 
                            <button type="submit" className="bg-primary text-white px-3 py-1 rounded-[10px]">Submit</button>
                        </div>
                    </form>
                </div>
            </div> */}

        <div className="w-full">
          <div className="text-center">
            <h1 className="text-primary text-[20px] md:text-[30px] font-[700] mb-5">
              Delete Customer Review
            </h1>
          </div>
          <table className="w-full ">
            {/* Table Heading */}
            <th className="bg-[#FFE0CC] rounded-t-[10px] grid grid-cols-[1fr_1fr_1fr_1fr]  item-center ">
              <td className="p-5 py-4">Sr. No.</td>
              <td className="p-5 py-4">Name</td>
              <td className="p-5 py-4">heading</td>
              <td className="p-5 py-4">Delete</td>
            </th>
            {/* Table Row */}
            {products &&
              products.map((name, index) => {
                return (
                  <tr
                    key={index}
                    className="grid grid-cols-[1fr_1fr_1fr_1fr] text-center my-5 "
                  >
                    <td className="flex items-center justify-center text-center">
                      {index + 1}
                    </td>
                    <td className="flex items-center text-left">
                      <div>
                        <h1 className="text-left mb-1">{name.name}</h1>
                      </div>
                    </td>
                    <td className="flex items-center justify-center text-center">
                      {name.heading}
                    </td>

                    <td
                      className="flex items-center justify-center text-center"
                      onClick={(e) => {
                        setIsOpen(true);
                        setDeleteId(name._id);
                      }}
                    >
                      <RiDeleteBin6Line
                        size={27}
                        className="text-[#FF7066] cursor-pointer"
                      />
                    </td>
                  </tr>
                );
              })}
          </table>
          <button
            onClick={() => {
              router.push("/admin/addCustomerReview");
            }}
            className="fixed z-100 right-10 bottom-5 rounded-full bg-[#1DA772] text-white px-4 text-[40px] w-[60px] h-[60px] flex items-center justify-center pb-[4px]"
          >
            +
          </button>
          <Modal
            isOpen={isOpen}
            onChange={() => {
              setIsOpen(false);
            }}
          >
            <div className="px-[200px] my-2">
              <h1>
                Are you sure? This particular blog will be deleted permanently !
              </h1>
              <div className="flex items-center gap-[30px] mt-5">
                <button
                  className="px-3 py-1 border-solid border-[#1DA772] text-[#1DA772] border-[1px] rounded-[10px]"
                  onClick={() => {
                    setIsOpen(false);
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
      </div>
    );
}

export default Page;