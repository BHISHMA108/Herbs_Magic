'use client'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'
import { BiHeart, BiSearch } from 'react-icons/bi'
import { HiShoppingCart } from 'react-icons/hi'
import SideBarButton from './SideBarButton'
import { usePathname } from 'next/navigation'
import useAuthModal from '@/hooks/useAuthModal'
import { useSelector } from 'react-redux'
import { toast } from 'react-hot-toast'
import AdminSideBarButton from './AdminSidebarButton'
import { FaRegUser } from "react-icons/fa6";
import { useState } from 'react';

interface NavBarProps {
	children: React.ReactNode
}

const NavBar: React.FC<NavBarProps> = ({ children }) => {
	const { wishlist } = useSelector((state: any) => state.wishlist)
	const { cart } = useSelector((state: any) => state.cart)
	const authModal = useAuthModal()
	const { user } = useSelector((state: any) => state.auth)
	const pathname = usePathname()
	const router = useRouter()
	const [showDropdown, setShowDropdown] = useState(false);

	// Extract user role from localStorage
	const storedUserData = typeof window !== "undefined" ? localStorage.getItem("userData") : null;
	const userData = storedUserData ? JSON.parse(storedUserData) : null;
	const userRole = userData?.role || "";

	const handleWishlistOpen = () => {
		if (!user) {
			toast('Please login or create account')
			return authModal.onOpen()
		}
		return router.push('/wishlist')
	}
	
	const handleCartOpen = () => {
		if (!user) {
			toast('Please login or create account')
			return authModal.onOpen()
		}
		return router.push('/cart')
	}
	
	const handleUserOpen = () => {
		if (!user) {
			toast('Please login or create account')
			return authModal.onOpen()
		}
		return router.push('/user/user-info')
	}

	return (
		<>
			{/* Mobile Navigation */}
			<div className="md:hidden sticky flex flex-col top-0 w-full z-[2002] bg-white shadow-sm">
				<div className="max-w-[1200px] w-full mx-auto px-4">
					<div className="relative flex flex-row justify-between items-center h-16">
						{!pathname.includes('admin') && <SideBarButton />}
						{user && pathname.includes('admin') && <AdminSideBarButton />}
						
						<div
							className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center w-28 h-12 cursor-pointer"
							onClick={() => router.push('/')}
						>
							<Image
								sizes="(max-width: 768px) 112px, 150px"
								quality={100}
								src={'/images/logo-new.png'}
								fill
								className="object-contain"
								alt="herbs-magic"
							/>
						</div>
						
						{!pathname.includes('admin') && (
							<div className="flex flex-row items-center gap-3">
								{pathname !== '/wishlist' && (
									<div
										className="relative flex justify-center items-center w-9 h-9 cursor-pointer hover:bg-gray-50 rounded-full transition-colors"
										onClick={handleWishlistOpen}
									>
										<BiHeart size={24} color="#24423A" />
										{wishlist.length > 0 && (
											<div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
												{wishlist.length > 99 ? '99+' : wishlist.length}
											</div>
										)}
									</div>
								)}
								
								{pathname !== '/cart' && (
									<div
										className="relative flex justify-center items-center w-9 h-9 border-2 border-[#24423A] rounded-full cursor-pointer hover:bg-gray-50 transition-colors"
										onClick={handleCartOpen}
									>
										<HiShoppingCart size={18} className="text-[#24423A]" />
										{cart.length > 0 && (
											<div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
												{cart.length > 99 ? '99+' : cart.length}
											</div>
										)}
									</div>
								)}
								
								<div 
									className='w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors'
									onClick={handleUserOpen}
								>
									<FaRegUser className='text-[#24423A]' size={20} />
								</div>
							</div>
						)}
					</div>
					
					{pathname === '/' && (
						<div className="flex items-center justify-center pb-3">
							<div
								className="flex border border-gray-200 rounded-lg w-full max-w-md h-10 hover:cursor-pointer hover:border-[#24423A] transition-colors"
								onClick={() => router.push('/search')}
							>
								<div className="h-full w-10 flex justify-center items-center">
									<BiSearch color="#24423A" size={20} />
								</div>
								<div className="flex items-center bg-gray-50 flex-grow rounded-r-lg">
									<input
										id="dummySearch"
										type="text"
										placeholder="Type here to search..."
										className="outline-none bg-transparent w-full px-3 text-sm"
										readOnly
									/>
								</div>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Desktop Navigation */}
			<div className="hidden md:block bg-white sticky top-0 z-[1000] shadow-sm">
				{/* Top Bar */}
				<div className="max-w-[1400px] mx-auto px-6 py-4">
					<div className="flex items-center justify-between">
						{/* Logo */}
						<div className="flex-shrink-0">
							<Image
								quality={100}
								onClick={() => router.push('/')}
								src={'/images/logo-new.png'}
								width={140}
								height={56}
								className="cursor-pointer hover:opacity-90 transition-opacity"
								alt="herbs-magic"
							/>
						</div>

						{/* Search Bar */}
						<div className="flex-1 max-w-2xl mx-8">
							<div
								className="flex border border-gray-200 rounded-lg h-11 hover:cursor-pointer hover:border-[#24423A] transition-colors"
								onClick={() => router.push('/search')}
							>
								<div className="h-full w-12 flex justify-center items-center">
									<BiSearch color="#24423A" size={22} />
								</div>
								<div className="flex items-center bg-gray-50 flex-grow rounded-r-lg">
									<input
										id="dummySearch"
										type="text"
										placeholder="Type here to search..."
										className="outline-none bg-transparent w-full px-4 text-sm"
										readOnly
									/>
								</div>
							</div>
						</div>

						{/* Right Icons */}
						<div className="flex items-center gap-4">
							{pathname !== '/wishlist' && (
								<div
									className="relative flex justify-center items-center w-10 h-10 cursor-pointer hover:bg-gray-50 rounded-full transition-colors"
									onClick={handleWishlistOpen}
								>
									<BiHeart size={26} color="#24423A" />
									{wishlist.length > 0 && (
										<div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
											{wishlist.length > 99 ? '99+' : wishlist.length}
										</div>
									)}
								</div>
							)}
							
							{pathname !== '/cart' && (
								<div
									className="relative flex justify-center items-center w-10 h-10 border-2 border-[#24423A] rounded-full cursor-pointer hover:bg-gray-50 transition-colors"
									onClick={handleCartOpen}
								>
									<HiShoppingCart size={20} className="text-[#24423A]" />
									{cart.length > 0 && (
										<div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
											{cart.length > 99 ? '99+' : cart.length}
										</div>
									)}
								</div>
							)}
							
							<div 
								className='w-10 h-10 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors'
								onClick={handleUserOpen}
							>
								<FaRegUser className='text-[#24423A]' size={22} />
							</div>
							
							{user && pathname.includes('admin') && (
								<div className="ml-2">
									<AdminSideBarButton />
								</div>
							)}
						</div>
					</div>
				</div>

				{/* Navigation Menu */}
				{!pathname.includes('admin') && (
					<div className="border-t border-gray-100">
						<div className="max-w-[1400px] mx-auto px-6">
							<div className="flex items-center gap-8 py-3 text-sm font-medium text-[#24423A]">
								<div 
									className="cursor-pointer hover:text-[#1a332a] transition-colors font-bold"
									onClick={() => router.push('/')}
								>
									ALL
								</div>
								<div 
									className="cursor-pointer hover:text-[#1a332a] transition-colors"
									onClick={() => router.push('/category/Skin Care')}
								>
									SKIN CARE
								</div>
								<div 
									className="cursor-pointer hover:text-[#1a332a] transition-colors"
									onClick={() => router.push('/category/Face Care')}
								>
									FACE CARE
								</div>
								<div 
									className="cursor-pointer hover:text-[#1a332a] transition-colors"
									onClick={() => router.push('/category/Hair Care')}
								>
									HAIR CARE
								</div>
								<div 
									className="cursor-pointer hover:text-[#1a332a] transition-colors"
									onClick={() => router.push('/category/Healthy Food')}
								>
									HEALTHY FOOD
								</div>
								<div 
									className="cursor-pointer hover:text-[#1a332a] transition-colors"
									onClick={() => router.push('/category/Perfumes')}
								>
									PERFUMES
								</div>
								<div 
									className="cursor-pointer hover:text-[#1a332a] transition-colors"
									onClick={() => router.push('/blogs')}
								>
									BLOGS
								</div>
								<div 
									className="cursor-pointer hover:text-[#1a332a] transition-colors"
									onClick={() => router.push('/bestSellers')}
								>
									BEST SELLERS
								</div>
								<div 
									className="cursor-pointer hover:text-[#1a332a] transition-colors"
									onClick={() => router.push('/newArrivals')}
								>
									NEW LAUNCHES
								</div>
								<div 
									className="cursor-pointer hover:text-[#1a332a] transition-colors"
									onClick={() => router.push('/selectScan')}
								>
									AI SCAN
								</div>
								
								{/* Dropdown Menu */}
								<div className="relative">
									<div
										className="cursor-pointer hover:text-[#1a332a] transition-colors flex items-center gap-1"
										onClick={() => setShowDropdown(!showDropdown)}
									>
										HELP & SETTINGS
										<svg className={`w-4 h-4 transition-transform ${showDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
										</svg>
									</div>
									{showDropdown && (
										<div className="absolute top-full left-0 bg-white border border-gray-200 rounded-lg shadow-lg mt-1 w-48 z-20">
											<ul className="py-2">
												{userRole === 'admin' && (
													<li
														className="py-2 px-4 hover:bg-gray-50 cursor-pointer text-sm"
														onClick={() => {
															router.push('/admin/Dashboard');
															setShowDropdown(false);
														}}
													>
														Admin Dashboard
													</li>
												)}
												<li
													className="py-2 px-4 hover:bg-gray-50 cursor-pointer text-sm"
													onClick={() => {
														router.push('/user/user-info');
														setShowDropdown(false);
													}}
												>
													Account Details
												</li>
												<li
													className="py-2 px-4 hover:bg-gray-50 cursor-pointer text-sm"
													onClick={() => {
														router.push('/privacypolicy');
														setShowDropdown(false);
													}}
												>
													Privacy Policy
												</li>
												<li
													className="py-2 px-4 hover:bg-gray-50 cursor-pointer text-sm"
													onClick={() => {
														router.push('/terms&conditions');
														setShowDropdown(false);
													}}
												>
													Terms & Conditions
												</li>
												<li
													className="py-2 px-4 hover:bg-gray-50 cursor-pointer text-sm"
													onClick={() => {
														router.push('/contact-us');
														setShowDropdown(false);
													}}
												>
													Contact Us
												</li>


												<li
													className="py-2 px-4 hover:bg-gray-50 cursor-pointer text-sm"
													onClick={() => {
														router.push('/feedback');
														setShowDropdown(false);
													}}
													>
													Give Feedback
													</li>

												<li
													className="py-2 px-4 hover:bg-gray-50 cursor-pointer text-sm"
													onClick={() => {
														router.push('/FAQ');
														setShowDropdown(false);
													}}
												>
													FAQs
												</li>
												<li
													className="py-2 px-4 hover:bg-gray-50 cursor-pointer text-sm"
													onClick={() => {
														router.push('/aboutUs');
														setShowDropdown(false);
													}}
												>
													About Us
												</li>
											</ul>
										</div>
									)}
								</div>
							</div>
						</div>
					</div>
				)}
			</div>
			{children}
		</>
	)
}

export default NavBar