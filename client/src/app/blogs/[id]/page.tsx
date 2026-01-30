"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { blogtype } from "@/types/types";
import axios from "axios";
import { useParams } from "next/navigation";
import React from "react";
import { useQuery } from "react-query";
import { IoIosHeartEmpty } from "react-icons/io";
import { FaRegBookmark, FaBookmark } from "react-icons/fa";
import ShareButton from "@/components/ShareButton";
import Comments from "./Comments";
import { useSelector, useDispatch } from "react-redux";
import parse from "html-react-parser";
import Image from "next/image";
import { toast } from "react-hot-toast";
import bannerI from "./Banner.png";
import BestSellerItems from "../../(site)/components/BestSellerItems";
import Footer from "@/app/(site)/components/Footer";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { toggleLike, selectAllLikes } from '@/redux/Features/likes/likesSlice';

const Page = () => {
  const dispatch = useDispatch();
  const likes = useSelector(selectAllLikes);
  const { user } = useSelector((state: any) => state.auth);
  const [isSaved, setIsSaved] = useState(false);
  const [nextId, setNextId] = useState(null);
  const [prevId, setPrevId] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  // const [isLiked, setIsLiked] = useState(false);

  const router = useRouter();
  const { id } = useParams();
  const blogId = Array.isArray(id) ? id[0] : id;

  // const handleLike = () => {
  //   setIsLiked((prev) => !prev);
  // };

  const handleLike = (blogId: string) => {
    dispatch(toggleLike(blogId));
  };


  // Check if device is mobile
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    checkIfMobile();

    // Add event listener for window resize
    window.addEventListener("resize", checkIfMobile);

    // Cleanup
    return () => {
      window.removeEventListener("resize", checkIfMobile);
    };
  }, []);

  useEffect(() => {
    const fetchSavedStatus = async () => {
      const response = await fetch(`/api/isBlogSaved/${blogId}`, {
        headers: {
          Authorization: `Bearer ${user}`,
        },
      });
      const data = await response.json();
      setIsSaved(data.isSaved);
    };

    fetchSavedStatus();
  }, [blogId, user]);

  const {
    data: blog,
    isLoading,
    refetch,
    isFetching,
  } = useQuery<blogtype>(
    ["blog"],
    async () => {
      let res = await axios.get(`/api/blogs/getBlog/${id}`);
      return res.data.blog;
    },
    {
      refetchOnMount: true,
      cacheTime: 0,
    }
  );

  useEffect(() => {
    axios.get("/api/blogs/getAllBlogs").then((response) => {
      const blogs = response.data.allBlogs;
      const ids = blogs.map((blog: { _id: string }) => blog._id);
      const index = ids.indexOf(id);

      if (index > 0) {
        setPrevId(ids[index - 1]);
      }
      if (index < ids.length - 1) {
        setNextId(ids[index + 1]);
      }
    });
  }, [id]);

  const handlePrevious = () => {
    if (prevId) {
      router.push("/blogs/" + prevId);
    }
  };

  const handleNext = () => {
    if (nextId) {
      router.push("/blogs/" + nextId);
    }
  };

  const formattedDate = blog?.date
    ? new Date(blog.date).toLocaleDateString("default", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "";

  const handleSaveBlog = async () => {
    if (isSaved) {
      const response = await fetch(`/api/unsaveBlog/${blogId}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${user}`,
        },
      });
      if (response.ok) {
        toast.success("Blog unsaved successfully");
        setIsSaved(false);
      } else {
        toast.error("Failed to unsave blog");
      }
    } else {
      const response = await fetch(`/api/saveBlog/${blogId}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${user}`,
        },
      });
      if (response.ok) {
        toast.success("Blog saved successfully");
        setIsSaved(true);
      } else {
        toast.error("Failed to save blog");
      }
    }
  };

  return (
    <>
      {blog && (
        <div className="w-full p-4 sm:p-7 bg-[#FFFFFF]">
          <div className="max-w-[1440px] mx-auto">
            <div className=" relative w-full mx-auto rounded-lg my-4">
              <Image
                width={800}
                height={600}
                className="w-full md:h-[600px] object-cover rounded-xl"
                src={blog.banner}
                alt="Banner"
              />
              <div className="absolute top-4 right-4 backdrop-blur-md bg-white/30 p-2 pb-[1.5px] rounded-lg shadow-lg border border-white/30 hover:bg-white/40 transition-all duration-300 cursor-pointer">
                <ShareButton title={blog.title} url={window.location.href} size={20}/>
              </div>
            </div>

            <div className="">
              <h1 className="text-[14px] m-0 opacity-60">{formattedDate}</h1>
              <h1
                className="font-bold text-left text-xl mt-2 mb-4 "
                style={{ color: "#24423A" }}
              >
                {blog.title}
              </h1>
            </div>

            <div className="mt-5">
              <div
                className="text-justify text-[#636363] font-[500] text-sm "
                dangerouslySetInnerHTML={{ __html: blog.content }}
              ></div>
            </div>

            {isMobile && <div className="pb-24"></div>}

            <div
              className={`flex items-center justify-between mt-5 ${
                isMobile
                  ? "fixed bottom-0 left-0 right-0 bg-white p-4 shadow-md z-10"
                  : ""
              }`}
            >
              <div className="flex gap-8 items-center">
                <div className="pt-2">
                <button onClick={() => handleLike(blogId)} className="flex items-center">
                  {likes[blogId]?.likedByCurrentUser ? (
                    <FaHeart className="w-full h-6 text-[red] transition-all duration-300" />
                  ) : (
                    <FaRegHeart className="w-full h-6 text-[red] transition-all duration-300" />
                  )}
                  <span className="ml-2">{likes[blogId]?.count || 0}</span>
                </button>
                </div>
                <div className="pt-2">
                  <ShareButton title={blog.title} url={window.location.href} size={26} />
                </div>
                <div className="cursor-pointer" onClick={handleSaveBlog}>
                  {isSaved ? (
                    <FaBookmark size={24} />
                  ) : (
                    <FaRegBookmark size={24} />
                  )}
                </div>
              </div>

              <button
                onClick={handleNext}
                className="font-bold text-base hover:text-gray-200 hover:bg-[#30554b] bg-[#24423A] px-10 py-2 rounded-md text-[#FFFFFF]"
              >
                NEXT
              </button>
            </div>

            <hr className="border-gray-600 my-5" />

            <div>
              <Comments blogId={blogId} />
            </div>

            <div>
              <div className="flex mt-20 items-center">
                <div className=" pr-[20px] tracking-[1.35px] text-primary text-[20px] font-semibold ">
                  Recommended
                </div>
              </div>
              <BestSellerItems />
            </div>
          </div>
        </div>
      )}
      <div className="mb-20 md:mb-0">
        <Footer />
      </div>
    </>
  );
};

export default Page;
