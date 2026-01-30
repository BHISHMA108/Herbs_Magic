'use client'
import React, { useState } from 'react'
import axios from "axios";
import toast from "react-hot-toast";
import { useSelector } from 'react-redux';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { IngredientType } from '@/types/types';
import { useQuery } from 'react-query';
import Modal from "@/components/Modal";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";

const Page = () => {
    const { user } = useSelector((state: any) => state.auth);
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [deleteId, setDeleteId] = useState('');
      const {
          data: products,
          isLoading,
          refetch,
          isFetching,
      } = useQuery<IngredientType[], Error>(
          ["customerReview"],
          async () => {
              let res = await axios.get("/api/getAllIngredients/");
            //   console.log(res.data)
              return res.data.ingredients;
          },
      );

    const handleDeleteOffer = async () => {
      try {
            const config = {
                headers: {
                Authorization: `Bearer ${user}`,
                },
            };
            const response = await axios.delete(`/api/ingredient/${deleteId}`,config);
           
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
              Manage Ingredients
            </h1>
          </div>
          <table className="w-full border-collapse border border-slate-500">
            {/* Table Heading */}
            <th className="bg-[#FFE0CC] rounded-t-[10px] grid grid-cols-[1fr_1fr_1fr_1fr_1fr] item-center border border-slate-600 ">
              <td className="p-5 py-4 border border-slate-700">Sr. No.</td>
              <td className="p-5 py-4 border border-slate-700">Name</td>
              <td className="p-5 py-4 border border-slate-700">Banner</td>
              <td className="p-5 py-4 border border-slate-700">Edit</td>
              <td className="p-5 py-4 border border-slate-700">Delete</td>
            </th>
            {/* Table Row */}
            {products &&
              products.map((name, index) => {
                return (
                  <tr
                    key={index}
                    className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr] text-center my-[45px] "
                  >
                    <td className="flex items-center justify-center text-center border-x border-slate-700">
                      {index + 1}
                    </td>
                    <td className="flex items-center text-left justify-center border-x border-slate-700">
                      <div>
                        <h1 className="text-left  mb-1">{name.name}</h1>
                      </div>
                    </td>
                    <td className="flex items-center justify-center text-center border-x border-slate-700">
                      <div className="h-[100px]">
                        <Image
                          src={name.image}
                          quality={100}
                          unoptimized
                          alt="Ingredient Image"
                          width={130}
                          height={100}
                          className=''
                        />
                      </div>
                    </td>
                    <td className="flex items-center justify-center text-center border-x border-slate-700">
                      <FaRegEdit
                        size={27}
                        className="text-primary cursor-pointer"
                      />
                    </td>
                    <td
                      className="flex items-center justify-center text-center border-x border-slate-700"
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
              router.push("/admin/addIngredient");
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
                Are you sure? This particular ingredient will be deleted
                permanently !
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