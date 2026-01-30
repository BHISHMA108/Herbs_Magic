"use client";
import React from "react";
import Image from "next/image";
import { useQuery } from "react-query";
import axios from "axios";
import { useSelector } from "react-redux";
import { SavedBlogType } from "@/types/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Skeleton } from "@mui/material";
import * as jwt_decode from 'jwt-decode';

const Page = () => {
  const { user } = useSelector((state: any) => state.auth);
  const router = useRouter();
//  const userId = '65aa52243d674d420fcaf781';
  // const token = localStorage.getItem('user');
  // console.log("Token"+ token);

  



  

  const {
    data: savedBlogs,
    isLoading,
    refetch,
    isFetching,
  } = useQuery<SavedBlogType[]>(
    ["savedBlogs"],
    async () => {
      let res = await axios.get("/api/getSavedBlogs/", {
        headers: {
          Authorization: `Bearer ${user}`,
        },
      });
      return res.data.reverse();
    },
    {
      refetchOnMount: true,
    }
  );

  return (
    <div className="flex w-full flex-col flex-no-wrap justify-center mx-2">
      <p className="text-[20px] font-bold tracking-[0.6px] my-3 text-left">
        Saved Blogs
      </p>

      {isLoading && <div>Getting your Blogs.....</div>}
      {isLoading && (
        <>
          <div className="flex my-2 mx-auto w-[90%] max-w-[775px] flex-col gap-3">
            <Skeleton variant="rounded" height={150} />
            <Skeleton variant="rounded" height={150} />
            <Skeleton variant="rounded" height={150} />
          </div>
        </>
      )}
      {!isLoading && savedBlogs && savedBlogs.length === 0 && (
        <div>Start building your collection! You haven't saved any blogs yet.</div>
      )}
      <div className="flex  flex-col flex-no-wrap justify-center items-center mx-3">
        {savedBlogs &&
          savedBlogs.length > 0 &&
          savedBlogs?.map((blog, index: number) => (
            <div
              className="flex w-full cursor-pointer flex-row  items-center  relative my-2 p-2 gap-2 rounded-[10px] bg-[#EAEEAF]"
              key={index}
              onClick={() => router.push("/blogs/" + blog._id)}
            >
              <div className="cursor-pointer relative min-w-[30%] h-full min-h-[152px] rounded-md overflow-hidden">
                <Image
                  className="object-contain"
                  src={blog.banner || "/images/sample.svg"}
                  alt="star"
                  layout="fill"
                />
              </div>
              <div className="flex flex-col">
                <p className="text-lg line-clamp-2 overflow-hidden font-semibold">
                  {blog.title}
                </p>
                <p className="text-md mt-4">
                  {new Date(blog.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Page;
