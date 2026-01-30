'use client'
import React from 'react'
import { useState } from 'react'
import Link from 'next/link'
import { FaLinkedin } from 'react-icons/fa'
import { FaInstagram } from 'react-icons/fa6'
import { FaFacebook } from 'react-icons/fa'
import { FaTwitter } from 'react-icons/fa'
import Image from 'next/image'

	
const Footer = () => {
		const [isQuickLinksOpen, setIsQuickLinksOpen] = useState(false);
		const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
		const [isviewUsOpen, setIsViewUsOpen] = useState(false);

		
	return (
		<>
			<div className="lg:hidden py-2 bg-primary text-white text-[20px] items-center">
				{/* Logo */}
						<div className="w-full flex justify-center items-center mt-4">
							<a href="/">
								<div className="w-[60%] ml-4 cursor-pointer py-1 px-1 bg-white flex items-center justify-center rounded-md">
									<Image
										src={'/images/logo-new.png'}
										className="bg-white py-1 w-[90%]"
										alt=""
										width={100}
										height={50}
									/>
								</div>
							</a>
						</div>
						<div className="text-center text-[16px] font-regular px-3 mt-3 mb-4 font-Lato">
							Discover Beauty from 
							<br/>
							Ancient Ayurveda
						</div>

						{/* Newsletter */}
			
						<h1 className="font-Lato text-[16px] font-[700] mb-4 ml-8">
							Subscribe to our Blog
						</h1>
						
						<div className='flex justify-center items-center mb-6'>
						<div className="w-[85%] p-2 rounded-[5px] flex justify-between bg-[#80999A]">
							<input
								type="text"
								className=" w-[50%] text-white pl-1 bg-[#80999A] text-[18px] placeholder-white"
								placeholder="Enter your email"
							/>
							<button className="bg-primary px-3 py-2 text-[16px] rounded-[5px] flex-end font-Lato font-regular">
								Subscribe
							</button>
						</div>
						</div>

								{/* Quick Links */}

								<div className="w-full max-w-md mx-auto border-t border-b border-gray-300-[#033234] text-white">
      <div
        className="flex justify-between items-center px-4 py-3 cursor-pointer"
        onClick={() => setIsQuickLinksOpen(!isQuickLinksOpen)}
      >
        <h1 className="text-lg font-semibold">Quick Links</h1>
		<span className={`transition-transform ${isQuickLinksOpen ? "rotate-180" : ""}`}>
  ▼
</span>

      </div>
      {isQuickLinksOpen && (
        <div className="border-t border-gray-300">
          <ul className="py-2">
            <li className="px-4 py-2 hover:bg-gray-700">
              <a href="/cart">Cart</a>
            </li>
            <li className="px-4 py-2 hover:bg-gray-700">
              <a href="/wishlist">Wishlist</a>
            </li>
            <li className="px-4 py-2 hover:bg-gray-700">
              <a href="/aboutUs">About Us</a>
            </li>
            <li className="px-4 py-2 hover:bg-gray-700">
              <a href="/contact-us">Contact Us</a>
            </li>
            <li className="px-4 py-2 hover:bg-gray-700">
              <a href="/privacypolicy">Privacy Policy</a>
            </li>
            <li className="px-4 py-2 hover:bg-gray-700">
              <a href="/terms&conditions">Terms & Conditions</a>
            </li>
          </ul>
        </div>
      )}
    </div>

	{/* Categories */}

	<div className="w-full max-w-md mx-auto border-t border-b border-gray-300-[#033234] text-white">
      <div
        className="flex justify-between items-center px-4 py-3 cursor-pointer"
        onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
      >
        <h1 className="text-lg font-semibold">Categories</h1>
		<span className={`transition-transform ${isCategoriesOpen ? "rotate-180" : ""}`}>
  ▼
</span>

      </div>
      {isCategoriesOpen && (
        <div className="border-t border-gray-300">
          <ul className="py-2">
            <li className="px-4 py-2 hover:bg-gray-700">
              <a href="/category/Skin Care">Skin Care</a>
            </li>
            <li className="px-4 py-2 hover:bg-gray-700">
              <a href="/category/Face Care">Face Care</a>
            </li>
            <li className="px-4 py-2 hover:bg-gray-700">
              <a href="/category/Hair Care">Hair Care</a>
            </li>
            <li className="px-4 py-2 hover:bg-gray-700">
              <a href="/category/Perfumes">Perfumes</a>
            </li>
          </ul>
        </div>
      )}
    </div>

{/* Visit us */}

<div className="w-full max-w-md mx-auto border-t border-b border-gray-300-[#033234] text-white">
      <div
        className="flex justify-between items-center px-4 py-3 cursor-pointer"
        onClick={() => setIsViewUsOpen(!isviewUsOpen)}
      >
        <h1 className="text-lg font-semibold">Visit Us</h1>
		<span className={`transition-transform ${isviewUsOpen ? "rotate-180" : ""}`}>
  ▼
</span>

      </div>
      {isviewUsOpen && (
        <div className="border-t border-gray-300">
          <div className="flex items-center justify-center space-x-4 mb-4 mt-2">
    <Link href="https://www.linkedin.com/company/herbs-magic/">
      <div className="bg-white p-3 rounded-full">
        <FaLinkedin size={30} className="text-[#0077b5]" />
      </div>
    </Link>
    <Link href="https://www.instagram.com/herbs.magic/">
      <div className="bg-white p-3 rounded-full">
        <FaInstagram size={30} className="text-[#E4405F]" />
      </div>
    </Link>
    <Link href="https://www.facebook.com/profile.php?id=100065607664965">
      <div className="bg-white p-3 rounded-full">
        <FaFacebook size={30} className="text-[#1877F2]" />
      </div>
    </Link>
    <Link href="https://twitter.com/Herbs__magic?t=y0rHaqYVa241iUGvnOexTw&s=09">
      <div className="bg-white p-3 rounded-full">
        <FaTwitter size={30} className="text-[#1DA1F2]" />
      </div>
    </Link>
  </div>
        </div>
      )}
    </div>


				</div>

			{/* Responsive - Desktop Navbar */}
			<div className="hidden lg:block">
				<div className="grid grid-cols-[2fr_2.2fr_2fr_2.7fr] gap-2 w-full bg-primary text-white flex items-center py-5">
					{/* Logo */}
					<div className="">
						<div className="w-full flex justify-center items-left">
							<a href="/">
								<div className="w-[40%] cursor-pointer py-1 px-2 bg-white flex items-center justify-center rounded-md">
									<Image
										src={'/images/logo-new.png'}
										className="bg-white py-2 w-[90%]"
										alt=""
										width={150}
										height={150}
									/>
								</div>
							</a>
						</div>

						<div className="text-left ml-16 text-[19px] px-3 mt-3 font-medium">
							Discover Beauty from <br/>
							Ancient Ayurveda
						</div>
					</div>

					{/* Quick Links */}

					<div className="flex gap-12 justify-center">
						<div>
							<h1 className="font-[600] uppercase text-[19px] my-4">
								Quick Links
							</h1>
							<a href="/cart">
								<h1 className="cursor-pointer mb-1 font-light">Cart</h1>
							</a>
							<a href="/wishlist">
								<h1 className="cursor-pointer mb-1 font-light">Wishlist</h1>
							</a>
							<a href="/aboutUs">
								<h1 className="cursor-pointer mb-1 font-light">About Us</h1>
							</a>
							<a href="/contact-us">
								<h1 className="cursor-pointer mb-1 font-light">Contact Us</h1>
							</a>
							<a href="/privacypolicy">
								<h1 className="cursor-pointer mb-1 font-light">
									Privacy Policy
								</h1>
							</a>
							<a href="/terms&conditions">
								<h1 className="cursor-pointer font-light">
									Terms & Conditions
								</h1>
							</a>
						</div>
						<div>
							<h1 className="font-[600] uppercase text-[19px] my-4">
								Categories
							</h1>
							<a href="/category/Hair Care">
								<h1 className="cursor-pointer mb-1 font-light">Hair Care</h1>
							</a>
							<a href="/category/Skin Care">
								<h1 className="cursor-pointer mb-1 font-light">Skin Care</h1>
							</a>
							<a href="/category/Face Care">
								<h1 className="cursor-pointer mb-1 font-light">Face Care</h1>
							</a>
							<a href="/category/Perfumes">
								<h1 className="cursor-pointer mb-1 font-light">Perfumes</h1>
							</a>
						</div>
					</div>

					{/* Social Media Icons */}
					<div>
						<h1 className="text-[19px] font-[600] mb-3 uppercase">
							Visit Us At:
						</h1>
						<div className="flex items-center justify-center space-x-4 mb-4 mt-2 ml-[-150px]">
    <Link href="https://www.linkedin.com/company/herbs-magic/">
      <div className="bg-white p-3 rounded-full">
        <FaLinkedin size={30} className="text-[#0077b5]" />
      </div>
    </Link>
    <Link href="https://www.instagram.com/herbs.magic/">
      <div className="bg-white p-3 rounded-full">
        <FaInstagram size={30} className="text-[#E4405F]" />
      </div>
    </Link>
    <Link href="https://www.facebook.com/profile.php?id=100065607664965">
      <div className="bg-white p-3 rounded-full">
        <FaFacebook size={30} className="text-[#1877F2]" />
      </div>
    </Link>
    <Link href="https://twitter.com/Herbs__magic?t=y0rHaqYVa241iUGvnOexTw&s=09">
      <div className="bg-white p-3 rounded-full">
        <FaTwitter size={30} className="text-[#1DA1F2]" />
      </div>
    </Link>
  </div>
					</div>

					{/* Newsletter */}
					<div>
						<h1 className="uppercase text-[19px] font-[600] mb-4">
							Subscribe to our Blog
						</h1>
						<div className="w-[75%] bg-[#80999A] p-2 rounded-[10px] flex justify-between">
							<input
								type="text"
								className=" w-[70%] text-white pl-2 bg-[#80999A] placeholder-white"
								placeholder="Enter your Email Address"
							/>
							<button className="bg-primary px-3 py-2 rounded-[10px] flex-end">
								Subscribe
							</button>
						</div>
					</div>
				</div>

				<div className="py-3 bg-primary text-white text-center font-[200] text-[15px]">
					<h1>Copyright @ HerbsMagic All Rights Reserved</h1>
				</div>
			</div>
		</>
	)
}

export default Footer
