'use client'
import Image from "next/image";
import { MdContentCopy } from "react-icons/md";
import { MdOutlineEdit } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import { Switch } from "@mui/material";
import Modal from "@/components/Modal";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { featuredItemtype } from "@/types/types";
import { useQuery } from "react-query";
import axios from "axios";
import useAuthModal from '@/hooks/useAuthModal'
import { AppDispatch } from '@/redux/store'

import React, { useEffect, useRef } from 'react'
import { BiArrowBack, BiSearch, BiSolidHome } from 'react-icons/bi'
import { GiBackwardTime } from 'react-icons/gi'
import { AiOutlineClose } from 'react-icons/ai'


const mockSearches = ['Hair Oil', 'Skin Care', 'Face Care products']
const PopularSearches = ['Herbs Magic Ayurvedic Keshavriddhi Hair Oil', 'Haldi Chandan Pack', 'Herbs Magic Ayurvedic Keshavriddhi Hair Oil | Hair Fall Control and Hair Growth with Bringharaj & Hibiscus','Herb Testing Product2']
import { useDispatch, useSelector } from 'react-redux'
import { addSearchHistory, removeSearchHistory } from '@/redux/Features/searchHistory/searchHistorySlice'
import toast from 'react-hot-toast'
import { twMerge } from 'tailwind-merge'
import { addToCart } from '@/redux/Features/cart/cartSlice'
import {  useQueryClient } from 'react-query';
import { addFeaturedItem } from "@/redux/Features/featuredItems/featuredItemSlice";








const Page = () => {
    
    
    const [isOpen, setIsOpen] = useState(false);
    const [deleteId, setDeleteId] = useState('');
    const [addid, setaddid] = useState('');
    const queryClient = useQueryClient();
    const authModal = useAuthModal()
    const { user , isLoading:userLoading} = useSelector((state: any) => state.auth)
    const dispatch = useDispatch<AppDispatch>()
    const router = useRouter()
    const inputElement = useRef<HTMLInputElement | null>(null);
    const [searchType, setSearchType] = React.useState<'Recent' | 'Featured' | 'Popular'>('Recent')
    const [search, setSearch] = React.useState('');
    const [filteredNames, setFilteredNames] = React.useState<{ _id: string, productName: string, productID: string }[]>([])
    useEffect(() => {
        if (inputElement.current) {
            inputElement.current.focus()
        }
    }, []);

    const {
        data: productNames,
        isLoading,
        isFetching,
    } = useQuery<{ _id: string, productName: string, productID: string,skinType:string }[], Error>(
        ["productNames"],
        async () => {
            let res = await axios.get("/api/productNames/");
            return res.data;
        },
    );

    const {
        data: featured,
        refetch
    } = useQuery<featuredItemtype[], Error>(
        ["featured"],
        async () => {
            let res = await axios.get("/api/featuredItem");
            return res.data;
        },
    );
    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value)

        if (productNames && productNames.length > 0) {
            setFilteredNames(productNames.filter(i => (e.target.value !== "" && (i.skinType.toLowerCase().replace(/ /g, '').includes(e.target.value.toLowerCase().replace(/ /g, ''))) || (i.productName.toLowerCase().replace(/ /g, '').includes(e.target.value.toLowerCase().replace(/ /g, ''))))))
        }
    };

    const handleDeleteOffer = async () => {
        try {
            const config = {
              headers: {
                Authorization: `Bearer ${user}`,
              },
            };
            const response = await axios.post('/api/removeFeaturedItem', {productID: deleteId}, config);
            if(response.status == 200){
                toast.success(response.data.message);
                setDeleteId('');
                refetch();
            } else {
                toast.error("Internal Server Error");
            }
          } catch (error) {
            toast.error('Internal Error!');
          }
        
        setIsOpen(false);
    }


    const handleAdd = async (productID:string) => {
        try {
            const config = {
              headers: {
                Authorization: `Bearer ${user}`,
              },
            };
            const response = await axios.post('/api/addFeaturedItem', {productID: productID}, config);
            console.log("ADD")
            if(response.status == 200){
                toast.success(response.data.message);
  
                refetch();
            } else {
                toast.error("Internal Server Error");
            }
          } catch (error) {
            toast.error('Internal Error!');
          }
        
    }




    return (
      <div className="px-10 md:grid ">
        <div className=" top right-10 ">
          <div className="flex px-[18px] gap-2 justify-between pb-[4px]">
            {/* Search bar */}
            <div className="p-1 flex border-[1px] rounded-xl border-[#24423acc] w-11/12 h-[46px]">
              {/* SearchIcon */}
              <div className="h-full w-[46px] flex justify-center items-center">
                <BiSearch color="#24423A" size={25} />
              </div>
              {/* Search input */}
              <div className="flex align-center items-center bg-[#F9FFF0] w-fit rounded-full flex-grow">
                <input
                  id="search-input"
                  value={search}
                  onChange={handleSearch}
                  type="text"
                  ref={inputElement}
                  placeholder="Type here to add feature item..."
                  className="outline-none bg-[#F9FFF0] w-full text-slate-600 tracking-[0.8px]"
                />
              </div>
            </div>

            {/* Clear search button */}
            <button
              className="text-[#24423A] px-1 font-medium tracking-[1.6px] underline cursor-pointer"
              onClick={() => {
                setSearch("");
                setFilteredNames([]);
                if (inputElement.current) {
                  inputElement.current.focus();
                }
              }}
            >
              clear
            </button>
          </div>

          {/* Nothing found text */}
          {productNames &&
            productNames.length > 0 &&
            filteredNames.length === 0 &&
            search !== "" && (
              <div className="flex top right-10 flex-col my-5 gap-4">
                Nothing found!
              </div>
            )}

          {/* Filtered products name */}
          {filteredNames.length > 0 && (
            <div className="flex flex-col gap-4 absolute top-[60px] right-10">
              {filteredNames?.map((name, index: number) => (
                <div
                  className="flex flex-col cursor-pointer w-full max-w-[300px]"
                  onClick={() => {
                    handleAdd(`${name.productID}`);
                  }}
                  key={index}
                >
                  <div className="text-lg pb-[10px]">{name.productName}</div>
                  <hr className="w-full h-[0.5px] bg-[#484a4963] text-[#484a4963]" />
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="pt-5">
          <table className="">
            {/* Table Heading */}
            <th className="bg-[#FFE0CC] rounded-t-[10px] grid grid-cols-[1fr_5fr_2fr_1fr_1fr_1fr] flex item-center ">
              <td className="p-5 py-4">Sr. No.</td>
              <td className="p-5 py-4">Featured Items</td>
              <td className="p-5 py-4">Title</td>
              <td className="p-5 py-4 text-left"></td>
              <td className="p-5 py-4 text-left">Delete</td>
            </th>
            {/* Table Row */}
            {featured &&
              featured.map((feature, index) => {
                return (
                  <tr
                    key={index}
                    className="grid grid-cols-[1fr_5fr_2fr_1fr_1fr_1fr] text-center my-5"
                  >
                    <td className="flex items-center justify-center text-center">
                      {index + 1}
                    </td>
                    <td className="px-5">
                      <div className="flex items-center justify-center gap-[40px]">
                        <Image
                          priority
                          key={index}
                          src={feature.image.imageData}
                          className="rounded-[10px]"
                          width={100}
                          height={100}
                          alt="Image"
                        />
                      </div>
                    </td>
                    <td className="px-5">
                      <div>
                        <h1 className="text-left mb-2">
                          {feature.productName}
                        </h1>
                      </div>
                    </td>

                    <td
                      className="flex items-center justify-center text-center"
                      onClick={(e) => {
                        setIsOpen(true);
                        setDeleteId(feature.productID);
                      }}
                    ></td>
                    <td
                      className="flex items-center justify-center text-center"
                      onClick={(e) => {
                        setIsOpen(true);
                        setDeleteId(feature.productID);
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
        </div>
        <Modal
          isOpen={isOpen}
          onChange={() => {
            setIsOpen(false);
          }}
        >
          <div className="px-[200px] my-2">
            <h1>
              Are you sure? This particular Featured Item will be deleted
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
    );
}

export default Page;