import useAuthModal from '@/hooks/useAuthModal'
import { UserDatatype } from '@/types/types'
import axios from 'axios'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React, { Dispatch } from 'react'
import { AiOutlineClose } from 'react-icons/ai'
import { BiSolidUser } from 'react-icons/bi'
import { useQuery } from 'react-query'
import { useSelector } from 'react-redux'
interface SideBarProps {
    show: boolean,
    // toggleSideBar: Dispatch<React.SetStateAction<boolean>>
    toggleSideBar: (val: boolean) => void
}
const AdminSidebar: React.FC<SideBarProps> = ({ show, toggleSideBar }) => {
    const router = useRouter()

    const handleLinks = (val: string) => {
        toggleSideBar(false)
        router.push(val)
    }



    return (
        <>
            {/* Sidebar */}
            <div className={`fixed rounded-r-[20px] top-0 bottom-0 left-0 w-4/5 ease-in-out duration-300  z-30 border overflow-auto  bg-[#EAEEAF] ${show ? 'translate-x-0' : '-translate-x-full'} md:w-[35%]`}>

                <div className='sticky top-0 bg-bg-dark flex  w-full justify-end '>
                    <button className='cursor-pointer rounded-full p-4 box-border flex items-center justify-center' onClick={() => toggleSideBar(false)}>
                        <AiOutlineClose size={25} />
                    </button>
                    <div className='absolute top-0 left-1/2 -translate-x-1/2  flex justify-center items-center w-2/6 max-w-[175px] h-[60px]'>
                        <Image sizes='(max-width:100%)' src={'/images/logo-cropped.png'} fill className='object-contain' alt='herbs- magic' />
                    </div>
                </div>

                {/* Options */}
                <div className='flex flex-col px-5 text-primary font-bold gap-2 text-[16px]'>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/')}>Shopping</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/inventory')}>Inventory</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/Dashboard')}>Dashboard</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/addProduct')}>Add Product</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/blogs')}>Add/Edit Blogs</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/coupons')}>Add/Edit Coupons</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/ingredients')}>Add/Edit Ingredients</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/addAboutUs')}>Add/Edit Customer Review</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/addProductReviews')}>Add Product Reviews Manually</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/FeaturedItem')}>Add Featured Items</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/addProductFAQs')}>Add ProductFAQs</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/EditTickerTape')}>Add TickerTape</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/DeliveryDetails')}>Sales Details</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/orderTracking')}>Order Tracking</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/analyticsBlogvisits')}>Analytics Blog</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/Ranking')}>Analytics Log Ranking</div>
                    <div className='cursor-pointer hover:underline' onClick={() => handleLinks('/admin/couponAnalytics')}>Analytics For Coupons</div>
                </div>

            </div >

            {/* Sidebar white background */}
            <div className={`fixed top-0 bottom-0 left-0 right-0 backdrop-blur-sm bg-white/30 bg-opacity-80 z-[29] ${show ? 'block' : 'hidden'}`
            }></div >

        </>
    )
}

export default AdminSidebar