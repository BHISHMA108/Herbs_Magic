"use client"

import React from 'react'
import { Rating } from '@mui/material'
import { useQuery } from 'react-query'
import axios from 'axios'
import { useSelector } from 'react-redux'

const Page = () => {
  const {user} = useSelector((state:any)=> state.auth)

  const {
    data:reviews,
    isLoading,
    refetch,
    isFetching,
  } = useQuery(
      ["reviews"],
      async () => {
        let res = await axios.get("/api/userData/", {
          headers: {
            Authorization: `Bearer ${user}`,
          },
        });

        let response = await axios.post(`/api/reviewsbyuserid`, {userID: res.data._id});
        console.log(response);
        return response.data.reviews;
      },
  );

  console.log(reviews)

  return (
    <div className='px-2'>
      {
        reviews && reviews.map(() => {
          <div>
            <div className="bg-[#EAEEAF] rounded-[10px] py-5 px-3 my-2"> 
              <div className='grid grid-cols-[3fr_2fr] gap-3'>
                <h1 className=" font-[700]">Extremely Good Product! This is an amazing product to bu...</h1>
                <Rating className="ml-5" precision={0.5} value={4}  readOnly/>
              </div>
              <h1 className="font-[700] mt-3">Comments Given: </h1>
              <p className="px-5">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugiat quibusdam delectus similique quidem atque sint provident repudiandae, sed, unde incidunt numquam dolorum tempora dignissimos tenetur eius vero, at commodi facilis.</p>
              <p className='text-[13px] text-[#00000066] mt-4 pl-5'>18 months</p>
            </div>
          </div>
        })
      }
      
      <div>
        <div className="bg-[#EAEEAF] rounded-[10px] py-5 px-3 my-2"> 
          <div className='grid grid-cols-[3fr_2fr] gap-3'>
            <h1 className=" font-[700]">Extremely Good Product! This is an amazing product to bu...</h1>
            <Rating className="ml-5" precision={0.5} value={4}  readOnly/>
          </div>
          <h1 className="font-[700] mt-3">Comments Given: </h1>
          <p className="px-5">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugiat quibusdam delectus similique quidem atque sint provident repudiandae, sed, unde incidunt numquam dolorum tempora dignissimos tenetur eius vero, at commodi facilis.</p>
          <p className='text-[13px] text-[#00000066] mt-4 pl-5'>18 months</p>
        </div>
      </div>
      <div>
        <div className="bg-[#EAEEAF] rounded-[10px] py-5 px-3 my-2"> 
          <div className='grid grid-cols-[3fr_2fr] gap-3'>
            <h1 className=" font-[700]">Extremely Good Product! This is an amazing product to bu...</h1>
            <Rating className="ml-5" precision={0.5} value={4}  readOnly/>
          </div>
          <h1 className="font-[700] mt-3">Comments Given: </h1>
          <p className="px-5">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugiat quibusdam delectus similique quidem atque sint provident repudiandae, sed, unde incidunt numquam dolorum tempora dignissimos tenetur eius vero, at commodi facilis.</p>
          <p className='text-[13px] text-[#00000066] mt-4 pl-5'>18 months</p>
        </div>
      </div>
      <div>
        <div className="bg-[#EAEEAF] rounded-[10px] py-5 px-3 my-2"> 
          <div className='grid grid-cols-[3fr_2fr] gap-3'>
            <h1 className=" font-[700]">Extremely Good Product! This is an amazing product to bu...</h1>
            <Rating className="ml-5" precision={0.5} value={4}  readOnly/>
          </div>
          <h1 className="font-[700] mt-3">Comments Given: </h1>
          <p className="px-5">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugiat quibusdam delectus similique quidem atque sint provident repudiandae, sed, unde incidunt numquam dolorum tempora dignissimos tenetur eius vero, at commodi facilis.</p>
          <p className='text-[13px] text-[#00000066] mt-4 pl-5'>18 months</p>
        </div>
      </div>
      <div>
        <div className="bg-[#EAEEAF] rounded-[10px] py-5 px-3 my-2"> 
          <div className='grid grid-cols-[3fr_2fr] gap-3'>
            <h1 className=" font-[700]">Extremely Good Product! This is an amazing product to bu...</h1>
            <Rating className="ml-5" precision={0.5} value={4}  readOnly/>
          </div>
          <h1 className="font-[700] mt-3">Comments Given: </h1>
          <p className="px-5">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugiat quibusdam delectus similique quidem atque sint provident repudiandae, sed, unde incidunt numquam dolorum tempora dignissimos tenetur eius vero, at commodi facilis.</p>
          <p className='text-[13px] text-[#00000066] mt-4 pl-5'>18 months</p>
        </div>
      </div>
    </div>
  )
}

export default Page