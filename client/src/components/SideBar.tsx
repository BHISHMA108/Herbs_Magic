'use client'
import useAuthModal from '@/hooks/useAuthModal'
import { initialState } from '@/redux/Features/auth/authSlice'
import { RootState } from '@/redux/store'

import { UserDatatype } from '@/types/types'
import axios from 'axios'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React, { useEffect, useRef } from 'react'
import { MdOutlinePersonOutline } from "react-icons/md";
import { useQuery } from 'react-query'

import { useSelector } from 'react-redux'

interface SideBarProps {
    show: boolean,
    toggleSideBar: (val: boolean) => void
}

const SideBar: React.FC<SideBarProps> = ({ show, toggleSideBar }) => {


    const sidebarRef = useRef<HTMLDivElement>(null);

    const router = useRouter();
    const authModal = useAuthModal();
    const { user } = useSelector<RootState, initialState>((state) => state.auth);


    const storedUserData = typeof window !== "undefined" ? localStorage.getItem("userData") : null;
    const userData = storedUserData ? JSON.parse(storedUserData) : null;
    const userRole = userData?.role || ""; // Extract role


    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
                toggleSideBar(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };


    }, [toggleSideBar]);

    const handleNavigation = (path: string) => {
        toggleSideBar(false);
        router.push(path);
    };

    const protectedNavigation = (path: string) => {
        if (!user) return authModal.onOpen();
        toggleSideBar(false);
        router.push(path);
    };

    // **Menu Structure (Object Key-Value Pairs)**
    const menuItems: { [key: string]: string } = {
        "Shop": "/shop",
        "Skin Care": "/category/Skin Care",
        "Hair Care": "/category/Hair Care",
        "Face Care": "/category/Face Care",
        "Perfume": "/category/Perfumes",
        "Blog": "/blogs",
        "Best Sellers": "/bestSellers",
        "New Launches": "/newArrivals"
    };

    let helpSettings: { [key: string]: string } = {

        "Admin": "/admin/Dashboard",
        "Account Details": "/user/user-info",
        "Privacy Policy": "/privacypolicy",
        "Terms & Conditions": "/terms&conditions",
        "Contact Us": "/contact-us",
        "Give Feedback": "/user/user-review",
        "FAQs": "/FAQ",
        "About Us": "/aboutUs"
    };

    // console.log("User Role: ", userRole);
    if (userRole !== 'admin') {
        delete helpSettings["Admin"];
        // console.log("Admin Removed");
        // console.log(helpSettings);
    }


    return (
        <>
            <div
                ref={sidebarRef}
                className={`fixed top-0 bottom-0 left-0 w-full max-h-screen ease-in-out duration-300 z-30 bg-white border-r-[1px] border-gray-300 ${show ? 'translate-x-0' : '-translate-x-full'}`}
            >
                {/* Close Button */}
                <div className="absolute top-2 right-4">
                    <button className="cursor-pointer text-white" onClick={() => toggleSideBar(false)}>
                        <div className="w-[24px] h-[24px] flex items-center justify-center text-[24px] font-bold">
                            ×
                        </div>
                    </button>
                </div>

                {/* User Section */}
                <div className="bg-[#24423A] w-full h-[48px] flex items-center px-5">
                    <div className="w-[35px] h-[35px] bg-white border-[2px] border-white rounded-full flex items-center justify-center">
                        <MdOutlinePersonOutline color="#24423A" size={20} />
                    </div>
                    <div className="text-white font-lato font-semibold ml-4" style={{ width: '37px', fontSize: '18px' }}>
                        Name
                    </div>
                </div>

                {/* Horizontal Line */}
                <div className="w-full h-[0px] border-t border-gray-300"></div>

                {/* Scrollable Sidebar Links */}
                <div className="flex flex-col font-lato font-semibold text-black text-[16px] overflow-y-auto h-[calc(100vh-48px)]">
                    {/* Main Navigation Links */}
                    {Object.entries(menuItems).map(([label, path], index) => (
                        <div key={index} className="h-16 border-b-2 flex items-center">
                            <div className="cursor-pointer hover:underline ps-4" onClick={() => handleNavigation(path)}>
                                {label}
                            </div>
                        </div>
                    ))}

                    {/* Help & Settings Section */}
                    <div className="text-black font-lato font-bold text-[25px] mt-4 ps-4">Help & Settings</div>

                    {/* Additional Settings Links */}
                    {Object.entries(helpSettings).map(([label, path], index) => (
                        <div key={index} className={`h-16 flex items-center ${index === Object.entries(helpSettings).length - 1 ? '' : 'border-b-2'}`}>
                            <div className="cursor-pointer hover:underline ps-4" onClick={() => handleNavigation(path)}>
                                {label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};


export default SideBar;