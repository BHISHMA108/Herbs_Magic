'use client'
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useQuery } from "react-query";
import axios from "axios";
import { IngredientType } from "@/types/types";
import React from "react";

const Ingredients = () => {
    const router = useRouter();
    const {
        data: ingredients,
        isLoading,
    } = useQuery<IngredientType[], Error>(
        ["ingredients"],
        async () => {
            const res = await axios.get("/api/getAllIngredients");
            return res.data.ingredients;
        },
    );
    

    return (
        <div className="p-4">
            <div className="flex mb-10">
                <h1 className="text-primary text-[24px] font-semibold font-Lato">Shop by Ingredients</h1>
            </div>

            {isLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[...Array(8)].map((_, index) => (
                        <div key={index} className="w-full h-[150px] bg-gray-200 animate-pulse"></div>
                    ))}
                </div>
            ) : (
                <>
                    {/* Desktop View */}
                    <div className="overflow-x-auto hidden md:block mt-2"
style={{
    scrollbarWidth: "none", // Hides scrollbar in Firefox
    msOverflowStyle: "none", // Hides scrollbar in IE and Edge
  }}>
  <div className="grid grid-rows-2 grid-flow-col gap-x-24 gap-y-16">
    {ingredients?.map((ingredient, index) => (
      <div
        key={index}
        className="relative bg-[#D8EFE5] h-[110px] w-[370px] mt-8 p-8 rounded-lg shadow hover:shadow-lg transition "
        onClick={() => router.push('/ingredients/' + ingredient.name)}
      >
        
        <div className="absolute -top-8 -right-2 w-[120px] h-[120px]">
        <Image
  src={ingredient.image.includes("imgur.com") ? ingredient.image.replace("imgur.com", "i.imgur.com") : ingredient.image}
  alt={ingredient.name}
  fill
  unoptimized
  className="rounded-full object-cover"
/>

        </div>
        <h2 className="mt-auto text-lg font-semibold text-gray-800">{ingredient.name}</h2>
        <button className="mt-2 text-blue-600 hover:underline">Buy now →</button>
      </div>
    ))}
  </div>
</div>

                    {/* Mobile View */}

<div className="md:hidden overflow-x-auto pb-4" 
style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
  <div className="grid grid-rows-2 grid-flow-col gap-4 w-max">
    {ingredients?.map((ingredient, index) => (
      <div
        key={index}
        className="relative bg-[#F3FAF7] h-[100px] w-[250px] p-4 mt-6 rounded-lg shadow hover:shadow-lg transition flex-shrink-0"
        onClick={() => router.push('/ingredients/' + ingredient.name)}
      >
        {/* Image Section */}
        <div className="absolute -top-8 -right-2 w-[100px] h-[100px]">
          <Image
            src={ingredient.image}
            alt={ingredient.name}
            fill
            unoptimized
            className="rounded-full object-cover"
          />
        </div>
        {/* Ingredient Name */}
        <h2 className="text-md font-semibold text-gray-800">{ingredient.name}</h2>
        <button className="mt-2 text-blue-600 hover:underline">Buy now →</button>
      </div>
    ))}
  </div>
</div>
                </>
            )}
        </div>
    );
};

export default Ingredients;
