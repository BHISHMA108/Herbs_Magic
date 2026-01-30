"use client";
import { WishListItemtype } from "@/types/types";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import WishListItem from "./components/WishListItem";
import WishListItemDesktop from "./components/WishListItemDesktop";
import { LinearProgress, Skeleton } from "@mui/material";
import Link from "next/link";

const Page = () => {
  const router = useRouter();

  const [wishlistData, setWishlistData] = useState<WishListItemtype[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInitialRender, setIsInitialRender] = useState(true);

  useEffect(() => {
    setIsInitialRender(false);
    const fetchWishlist = async () => {
      setIsLoading(true);
      setError(null);
      const token = localStorage.getItem("user");
      if (!token) {
        console.warn("No token found. Redirecting to login.");
        router.push("/");
        return;
      }
      const cleanedToken = token.replace(/^"|"$/g, "");

      try {
        const res = await axios.get("/api/wishlist", {
          headers: {
            Authorization: `Bearer ${cleanedToken}`,
          },
        });

        if (res.data && res.data.wishlist) {
          setWishlistData(res.data.wishlist);
        } else {
          setWishlistData([]);
        }
        setIsLoading(false);
      } catch (err: any) {
        setError(err.message || "Failed to fetch wishlist");
        setIsLoading(false);
      }
    };

    if (!isInitialRender) {
      fetchWishlist();
    }
  }, [isInitialRender]);

  const showLoading = isLoading || isInitialRender;
  const isEmpty = !isLoading && !showLoading && (!wishlistData || wishlistData.length === 0);
  const hasWishlistItems = !isLoading && !showLoading && wishlistData && wishlistData.length > 0;

  return (
    <div className="mt-4 px-2 sm:px-6 lg:px-12">
      {/* Loading Bar */}
      <div className="fixed top-[70px] left-0 right-0 w-full h-[4px] z-50">
        {showLoading && (
          <LinearProgress
            sx={{
              backgroundColor: "#EAEEB9",
              "& .MuiLinearProgress-bar": {
                backgroundColor: "#24423A",
              },
            }}
          />
        )}
      </div>

      {/* Header */}
      <div className="flex items-center mb-4 sm:hidden">
        <div className="ml-4 text-2xl font-bold">WISHLIST</div>
        {hasWishlistItems && wishlistData && (
          <div className="ml-3 font-semibold text-sm text-[#555]">
            ({wishlistData.length} {wishlistData.length === 1 ? "item" : "items"})
          </div>
        )}
      </div>

      <div className="hidden sm:block text-center mt-4">
        <div className="relative inline-block">
          <div
            className="absolute bottom-2 left-0 w-[40%] h-0.5"
            style={{ backgroundColor: "#484A49" }}
          />
          <h1 className="text-3xl font-bold px-4">WISHLIST</h1>
          <div
            className="absolute bottom-2 right-0 w-[40%] h-0.5"
            style={{ backgroundColor: "#484A49" }}
          />
        </div>
        {hasWishlistItems && (
          <div className="font-semibold text-base text-[#555] mt-2">
            ({wishlistData.length} {wishlistData.length === 1 ? "item" : "items"})
          </div>
        )}
      </div>

      {/* Loading Message */}
      {showLoading && (
        <div className="text-lg font-medium mx-4 text-primary my-5">
          Your Wishlist is on the way...
        </div>
      )}

      {/* Skeletons */}
      {showLoading && (
        <div className="flex flex-col gap-3 w-[90%] max-w-[775px] mx-auto my-4">
          <Skeleton variant="rounded" height={150} />
          <Skeleton variant="rounded" height={150} />
          <Skeleton variant="rounded" height={150} />
        </div>
      )}

      {/* Empty Wishlist */}
      {isEmpty && !showLoading && (
        <div className="ml-4 text-xl font-medium">
          Empty Wishlist!{" "}
          <Link href={"/"} className="underline cursor-pointer">
            Shop Now
          </Link>
        </div>
      )}

      {/* Error Message */}
      {error && !showLoading && (
        <div className="ml-4 text-red-500 text-xl font-medium">
          Error fetching wishlist: {error}
        </div>
      )}

      {/* Wishlist Grid */}
      {wishlistData && wishlistData.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mt-6">
          {wishlistData.map((wishlistItem, index) => (
            <React.Fragment key={index}>
              {/* Mobile View */}
              <div className="sm:hidden">
                <WishListItem
                  wishlistItem={wishlistItem}
                  refetch={() => {}}
                  isFetching={false}
                />
              </div>

              {/* Desktop View */}
              <div className="hidden sm:block">
                <WishListItemDesktop
                  wishlistItem={wishlistItem}
                  refetch={() => {}}
                  isFetching={false}
                />
              </div>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};

export default Page;
