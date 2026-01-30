"use client";
import { TextField } from "@mui/material";
import React from "react";
import { useState } from "react";
import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import axios from "axios";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";


const Page = () => {
  const { user } = useSelector((state: any) => state.auth);

  const config = {
    headers: {
      Authorization: `Bearer ${user}`,
    },
  };

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  const handleSubimt = async (e : any) => {
    e.preventDefault();
    const data = {
      name,
      email,
      message
    }

    await axios.post('/api/contactUs', { data }, config).then((res) => {
      if(res.status == 200){
        toast.success('Email Posted Successfully');
      }
    }).catch((error) => {
      toast.error('Internal Server Error');
      console.log(error);
    });
  }


  return (
    <>
      <div className="mb-10 w-[400px]">
        <div className="bg-[#EAEEAF] flex flex-col flex-no-wrap justify-center py-8 px-4 my-6 rounded-[15px]">
          <p className="text-[#24423A] text-[18px] font-[800] uppercase mb-[15px] text-center">React Us At</p>
          <div className="flex flex-col flex-no-wrap justify-center items-start">
            <p className="text-[#24423A] text-[13px] font-[500] my-[6px]"> Email : herbsmagic@gmail.com </p>
            <p className="text-[#24423A] text-[13px] font-[500] my-[6px]"> WhatsApp Number : 5767484795</p>
            <p className="text-[#24423A] text-[13px] font-[500] my-[6px]"> Address : Pune , Maharashtra , India</p>
          </div>
        </div>
        <div className="w-[100%] bg-[#EAEEAF] text-center rounded-[15px] py-5 px-1">
          <p className="text-[#24423A] text-[18px] font-[800] uppercase mb-[#25px] text-center mb-5">Contact Us</p>
          <h1 className="text-[#24423A] text-left mx-3">Email</h1>
          <input type="email" onChange={(e) => {setEmail(e.target.value);}} className="text-[14px] mt-1 rounded-full w-[95%] mb-3 p-2 px-3" placeholder="Enter your Email"/>
          <h1 className="text-[#24423A] text-left mx-3" >Name</h1>
          <input type="text" onChange={(e) => {setName(e.target.value);}} className="text-[14px] rounded-full mt-1 w-[95%] mb-3 p-2 px-3" placeholder="Enter your Name"/>
          <h1 className="text-left text-[#24423A] mx-3">Message</h1>
          <textarea onChange={(e) => {setMessage(e.target.value);}} className="text-[15px] w-[95%] mt-1 mb-3 p-2 rounded-[10px] h-100" placeholder="Enter your Message"/>
          <button type="submit" onClick={handleSubimt} className="bg-[#003334] px-7 text-white rounded-full py-2">SUBMIT</button>
          <div className='flex items-center justify-center mb-4 mt-5'>
            <Link href={'https://www.linkedin.com/company/herbs-magic-official/'} className='mx-3 text-[#24423A]'><FaLinkedin size={25} /></Link>
            <Link href={'https://www.instagram.com/herbs.magic/'} className='mx-3 text-[#24423A]'><FaInstagram size={25} /></Link>
            <Link href={'https://www.facebook.com/profile.php?id=100065607664965'} className='mx-3 text-[#24423A]'><FaFacebook size={25} /></Link>
            <Link href={'https://twitter.com/Herbs__magic?t=y0rHaqYVa241iUGvnOexTw&s=09'} className='mx-3 text-[#24423A]'><FaTwitter size={25} /></Link>
        </div>
        </div>
      </div>
    </>
  );
};

export default Page;