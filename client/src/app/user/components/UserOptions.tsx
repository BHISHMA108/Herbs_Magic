"use client";
import React, { useState, useEffect } from "react";
import { reset } from "@/redux/Features/order/orderSlice";
import { reset as CartReset } from "@/redux/Features/cart/cartSlice";
import { reset as WishListReset } from "@/redux/Features/wishlist/wishlistSlice";
import { reset as UserReset } from "@/redux/Features/auth/authSlice";

import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { logout } from "@/redux/Features/auth/authSlice";
import { AppDispatch } from "@/redux/store";
import toast from "react-hot-toast";

import { FaBars, FaTimes } from "react-icons/fa"; // Import collapse icons

import Image from "next/image";
import Page from "../user-info/page";
import OrdersInfo from "./OrdersInfo";
import AddAddressPage from "../address-info/page";
import Page1 from "../aboutUs/page";
import FAQPage from "../faqs/page";

interface UserProps {
  userData?: any;
}

const UserOptions: React.FC<UserProps> = ({ userData }) => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<string>("");

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 464);
    };
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const handleLogout = () => {
    dispatch(reset());
    dispatch(CartReset());
    dispatch(WishListReset());
    dispatch(UserReset());
    dispatch(logout());
    toast.success("Logged out successfully!");
    router.push("/");
  };

  const options = [
    {
      title: "Personal Details",
      description: "Name, Gender, Contact Details",
      icon: "/images/Image.png",
      path: "/user/user-info",
      Element: Page,
    },
    {
      title: "Orders",
      description: "Check online & In store orders",
      icon: "/images/Image (2).png",
      path: "/user/order-info",
      Element: OrdersInfo,
    },
    {
      title: "Addresses",
      description: "Manage Saved Addresses",
      icon: "/images/Image (3).png",
      path: "/user/address-info",
      Element: AddAddressPage,
    },
    {
      title: "About us",
      description: "Find out more about us",
      icon: "/images/t.png",
      path: "/user/aboutUs",
      Element: Page1
    },
    {
      title: "Saved Blogs",
      description: "View your bookmarked blogs",
      icon: "/images/save.png",
      path: "/user/saved-blogs",
      Element: null
    },
    {
      title: "Help & FAQ",
      description: "Find out more about us",
      icon: "/images/Image (4).png",
      path: "/user/faqs",
      Element: FAQPage
    },
  ];

  const handleTabClickDesktop = (path: string) => {
    setActiveTab(path);
    router.push(path);
  };

  const handleTabClickMobile = (path: string) => {
    setActiveTab(path);
    setShowContent(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToOptions = () => {
    setShowContent(false);
    setActiveTab("");
  };

  const filteredOptions = options.filter(({ title }) =>
    title.toLowerCase().includes(search.toLowerCase())
  );

  const renderActiveContent = () => {
    const option = options.find((option) => option.path === activeTab);
    if (option?.Element) {
      return React.createElement(option.Element);
    }
    return null;
  };

  return (
    <div className={`bg-white p-4 sm:mt-[75px] sm:ml-[40px] w-full sm:w-[415px] sm:pl-[25px] sm:fixed sm:top-0 sm:left-0 sm:h-auto sm:overflow-hidden 
    transition-all duration-300 ease-in-out ${isSidebarOpen ? "md:w-[300px]" : "md:w-[60px]"} md:p-2`}>

      {isMobile && showContent ? (
        <div className="w-full">
          <div className="flex items-center mb-4">
            <button
              onClick={handleBackToOptions}
              className="flex items-center text-gray-700"
            >
              <FaTimes className="mr-2" /> Back to Options
            </button>
          </div>
          <div className="mt-4">{renderActiveContent()}</div>

        </div>
      ) : (
        <>
          <div className="md:flex md:justify-end md:pr-4 hidden">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-gray-700 text-2xl focus:outline-none">
              {isSidebarOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          <div className="mb-4 hidden sm:block">
            <h1 className="text-[#31292D] text-[24px] font-Lato font-regular pl-0 mt-2">My Account</h1>
          </div>

          <div className="mb-4 lg:hidden">
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-2 bg-[#F4F4F4] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Options List */}
          {filteredOptions.map(({ title, description, icon, path }, index) => (
            <div
              key={index}
              className={`w-full flex items-center justify-between cursor-pointer p-3 border-b last:border-b-0 
                ${activeTab === path ? "bg-gray-200 rounded-lg" : "bg-white"}
                ${title === "Refer & Earn" ? "hidden sm:block" : ""}`}
              onClick={() => {
                isMobile ? handleTabClickMobile(path) : handleTabClickDesktop(path);
              }}
            >
              <div className="flex items-center w-full">
                <Image
                  alt="icon"
                  src={icon}
                  width={24}
                  height={30}
                  className="flex-shrink-0 ml-[-10px] sm:w-[20px] sm:h-[22px]"
                />
                <div className="ml-5 flex-grow">
                  <div className="flex flex-col">
                    <div className="text-[#31292D] lg:text-[#423C3F] text-[21.5px] font-Inter lg:text-[17.5px] lg:font-Lato lg:font-regular leading-5 mt-2 lg:mt-0">
                      {title}
                    </div>
                    <div className="text-[#726C6E] text-[15.5px] font-Inter font-semibold lg:text-[11.5px] lg:font-Lato lg:font-regular leading-4 mt-4 sm:mt-2 sm:mb-2 mb-4">
                      {description}
                    </div>
                  </div>
                </div>
                <Image
                  alt="user"
                  src="/images/Image (1).png"
                  width={11}
                  height={19}
                  className="sm:hidden flex-shrink-0"
                />
              </div>
            </div>
          ))}

          {!isMobile && activeTab && (
            <div className="hidden md:block md:absolute md:left-[320px] md:top-0 md:w-[calc(100vw-350px)] md:h-full md:p-4">
              {renderActiveContent()}
            </div>
          )}

          {/* Footer links */}
          <div className="mt-6 space-y-4">
            <div
              className="text-[#31292D] sm:text-[18.5px] sm:font-Lato sm:font-semibold leading-5 cursor-pointer"
              onClick={() => router.push("/contact-us")}
            >
              Contact Us
            </div>
            <div
              className="text-[#31292D] sm:text-[18.5px] sm:font-Lato sm:font-regular leading-5 cursor-pointer"
              onClick={() => router.push("/help")}
            >
              Help & Support
            </div>
            <button
              className="text-[#31292D] sm:text-[18.5px] sm:font-Lato sm:font-semibold leading-5 cursor-pointer"
              onClick={() => router.push("/privacypolicy")}
            >
              Privacy Policy
            </button>
            <div
              className="text-[#F32C29] sm:text-[19px] sm:font-Lato sm:font-semibold leading-5 cursor-pointer"
              onClick={handleLogout}
            >
              Logout
            </div>
          </div>
        </>
      )}
    </div>
  );
};


export default UserOptions;