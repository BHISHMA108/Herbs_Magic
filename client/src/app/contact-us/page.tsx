"use client";
import { TextField } from "@mui/material";
import React, { useState } from "react";
import Link from "next/link";
import { FaLinkedin, FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import axios from "axios";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import Head from "next/head"; // ← import Head from next/head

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
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    const data = { name, email, message };

    try {
      const res = await axios.post('/api/contactUs', { data }, config);
      if (res.status === 200) {
        toast.success('Email Posted Successfully');
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch (error) {
      toast.error('Internal Server Error');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Head>
        <link rel="canonical" href="https://theherbsmagic.com/contact-us" />
      </Head>

      <div className="flex justify-center px-4 py-2">
        <div className="max-w-[450px] w-full">

          {/* Static Contact Info Block */}
          <div className="bg-[#EAEEAF] flex flex-col justify-center py-8 px-4 my-6 rounded-[15px]">
            <p className="text-[#24423A] text-[18px] font-[800] uppercase mb-[15px] text-center">Reach Us At</p>
            <div className="flex flex-col justify-center items-start space-y-2">
              <p className="text-[#24423A] text-[13px] font-[500]">Email: herbsmagic@gmail.com</p>
              <p className="text-[#24423A] text-[13px] font-[500]">WhatsApp Number: 5767484795</p>
              <p className="text-[#24423A] text-[13px] font-[500]">Address: Pune, Maharashtra, India</p>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="bg-white rounded-[15px] p-6">
            <p className="text-[#24423A] text-[20px] font-bold uppercase mb-1 text-center">Contact Us</p>
            <p className="text-[#24423A] text-center text-sm mb-5">Let’s get in touch!</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-left text-[#24423A] mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2 px-4 text-[14px] rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-[#24423A]"
                  placeholder="Enter your Email"
                  required
                />
              </div>

              <div>
                <label className="block text-left text-[#24423A] mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2 px-4 text-[14px] rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-[#24423A]"
                  placeholder="Enter your Name"
                  required
                />
              </div>

              <div>
                <label className="block text-left text-[#24423A] mb-1">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3 px-4 text-[14px] h-28 rounded-[10px] shadow-md resize-none focus:outline-none focus:ring-2 focus:ring-[#24423A]"
                  placeholder="Enter your Message"
                  required
                />
              </div>

              {/* Newsletter checkbox */}
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="newsletter" className="accent-[#24423A]" />
                <label htmlFor="newsletter" className="text-sm text-[#24423A]">
                  I would like to receive the newsletter.
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-[55%] mx-auto block bg-[#003334] text-white text-base font-semibold rounded-full py-3 transition-all duration-200 ${loading ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-lg hover:brightness-110'
                  }`}
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center mt-2 space-x-5 text-[#24423A] text-3xl">
            <Link href="https://www.instagram.com/herbs.magic/" target="_blank"><FaInstagram /></Link>
            <Link href="https://twitter.com/Herbs__magic?t=y0rHaqYVa241iUGvnOexTw&s=09" target="_blank"><FaTwitter /></Link>
            <Link href="https://www.facebook.com/profile.php?id=100065607664965" target="_blank"><FaFacebook /></Link>
            <Link href="https://www.linkedin.com/" target="_blank"><FaLinkedin /></Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
