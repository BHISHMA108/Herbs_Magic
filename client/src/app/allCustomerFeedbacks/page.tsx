"use client";

import React, { useState } from "react";
import axios from "axios";
import { customerReviewType } from "@/types/types";
import { useQuery } from "react-query";
import { Skeleton, Rating } from "@mui/material";
import Image from "next/image";

const Page = () => {
  const [selectedProduct, setSelectedProduct] =
    useState<customerReviewType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: products, isLoading } = useQuery<customerReviewType[], Error>(
    ["customerReview"],
    async () => {
      const res = await axios.get("/api/aboutUs/");
      return res.data.allaboutUs;
    }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Skeleton
              variant="text"
              width={300}
              height={60}
              className="mx-auto mb-4"
            />
            <Skeleton
              variant="text"
              width={500}
              height={30}
              className="mx-auto"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-lg">
                <Skeleton
                  variant="circular"
                  width={100}
                  height={100}
                  className="mx-auto mb-4"
                />
                <Skeleton
                  variant="text"
                  width="80%"
                  height={30}
                  className="mx-auto mb-2"
                />
                <Skeleton
                  variant="text"
                  width="60%"
                  height={20}
                  className="mx-auto mb-2"
                />
                <Skeleton
                  variant="text"
                  width="100%"
                  height={60}
                  className="mx-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-12 h-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No Reviews Yet...!
          </h3>
          <p className="text-gray-500">
            Customer testimonials will appear here once available.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-700 bg-clip-text text-transparent mb-4">
            Customer Testimonials
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover what our valued customers have to say about their
            experience
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              onClick={() => {
                setSelectedProduct(product);
                setIsModalOpen(true);
              }}
              className="cursor-pointer group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 p-6 border border-white/20 hover:border-blue-200/50"
            >
              <div className="relative mb-6">
                <div className="w-24 h-24 mx-auto relative">
                  <Image
                    src={product.banner}
                    width={96}
                    height={96}
                    alt={`${product.name}'s photo`}
                    className="w-full h-full object-cover border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300 rounded-full"
                  />
                </div>
              </div>
              <h2 className="text-xl font-bold text-gray-800 text-center mb-2 group-hover:text-blue-700 transition-colors duration-300">
                {product.name}
              </h2>
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-full px-4 py-2">
                  <Rating
                    readOnly
                    value={product.review}
                    size="small"
                    className="text-yellow-500"
                  />
                </div>
              </div>
              <h3 className="text-sm font-semibold text-blue-600 text-center mb-3 uppercase tracking-wide">
                {product.heading}
              </h3>
              <div className="relative">
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-4 pl-4 italic">
                  {product.description}
                </p>
              </div>
              <div className="mt-4 flex justify-center space-x-1">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 bg-black rounded-full opacity-30 group-hover:opacity-60 transition-opacity duration-300"
                  ></div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 bg-white/50 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="group">
              <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform duration-300">
                {products.length}+
              </div>
              <div className="text-gray-600 font-medium">Happy Customers</div>
            </div>
            <div className="group">
              <div className="text-3xl font-bold text-emerald-600 mb-2 group-hover:scale-110 transition-transform duration-300">
                {(
                  products.reduce((acc, p) => acc + p.review, 0) /
                  products.length
                ).toFixed(1)}
                ⭐
              </div>
              <div className="text-gray-600 font-medium">Average Rating</div>
            </div>
            <div className="group">
              <div className="text-3xl font-bold text-purple-600 mb-2 group-hover:scale-110 transition-transform duration-300">
                100%
              </div>
              <div className="text-gray-600 font-medium">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && selectedProduct && (
        <div
          className="fixed inset-0 mt-20 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-xl relative pointer-events-none">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-black text-2xl font-bold"
              onClick={() => setIsModalOpen(false)}
            >
              &times;
            </button>
            <div className="w-full h-48 relative mb-4">
              <Image
                src={selectedProduct.banner}
                fill
                alt={selectedProduct.name}
                className="rounded-xl object-contain"
              />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {selectedProduct.name}
            </h2>
            <h3 className="text-sm uppercase text-blue-600 font-semibold mb-3">
              {selectedProduct.heading}
            </h3>
            <Rating
              readOnly
              value={selectedProduct.review}
              size="medium"
              className="text-yellow-500 mb-4"
            />
            <p className="text-gray-700 leading-normal">
              {selectedProduct.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;
