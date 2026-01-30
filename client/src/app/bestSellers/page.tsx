"use client";
import { newArrivalProduct } from "@/types/types";
import axios from "axios";
import React, { useState, useCallback, useEffect, useRef } from "react";
import { useQuery } from "react-query";
import NewArrivalItem from "@/app/newArrivals/components/NewArrivalItem";
import { LinearProgress, Skeleton } from "@mui/material";
import Filter  from "../bestSellers/components/Filter";
import FilterModal from "../bestSellers/components/FilterModal";
import SortModal from "../category/[categoryName]/components/sortModal";
import toast from "react-hot-toast";
import Head from "next/head"; // ✅ Import Head

const Page = () => {
  const [filteredProducts, setFilteredProducts] = useState<newArrivalProduct[]>([]);
  const [priceRange, setPriceRange] = useState<number[]>([0, 1000]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "Skin Care",
    "Face Care",
    "Hair Care",
    "Fragrance",
  ]);
  const [selectedGenders, setSelectedGenders] = useState<string[]>([
    "Male",
    "Female",
    "Unisex",
  ]);
  const [visibleCount, setVisibleCount] = useState<number>(4);
  const [sortOption, setSortOption] = useState("");
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const {
    data: products,
    isLoading,
    isFetching,
  } = useQuery<newArrivalProduct[], Error>(["bestSellersAll"], async () => {
    const res = await axios.get("api/bestSellersAll/");
    return res.data;
  });

  const sortProducts = (products: newArrivalProduct[], sortId: string): newArrivalProduct[] => {
    const sortedProducts = [...products];

    switch (sortId) {
      case "price_low_high":
        return sortedProducts.sort((a, b) => a.mrpPrice - b.mrpPrice);
      case "price_high_low":
        return sortedProducts.sort((a, b) => b.mrpPrice - a.mrpPrice);
      default:
        return sortedProducts;
    }
  };

  const filterProducts = useCallback(() => {
    if (!products) return;

    const isPriceMatch = (product: newArrivalProduct) => {
      const [min, max] = priceRange;
      return product.mrpPrice >= min && product.mrpPrice <= max;
    };

    const filtered = products.filter((product) => {
      const categoryMatch = selectedCategories.includes(
        product.productDomain.name
      );
      const priceMatch = isPriceMatch(product);
      const genderMatch = selectedGenders.includes(product.genderTarget);

      return categoryMatch && priceMatch && genderMatch;
    });

    const sortedAndFiltered = sortProducts(filtered, sortOption);

    setFilteredProducts(sortedAndFiltered);
    setVisibleCount(4);
  }, [products, selectedCategories, selectedGenders, priceRange, sortOption]);

  useEffect(() => {
    if (products) {
      setFilteredProducts(products);
      setVisibleCount(4);
    }
  }, [products]);

  useEffect(() => {
    filterProducts();
  }, [filterProducts]);

  useEffect(() => {
    const currentRef = loadMoreRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prevCount) => prevCount + 3);
        }
      },
      { threshold: 0.5 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const handleSortChange = (newSort: string) => {
    setSortOption(newSort);
    filterProducts();
    toast.success("Sort applied!");
  };

  const applyFilters = () => {
    filterProducts();
    toast.success("Applied Filters!");
  };

  const removeAllFilters = () => {
    setPriceRange([0, 1000]);
    setSelectedCategories(["Hair Care", "Face Care", "Skin Care", "Fragrance"]);
    setSelectedGenders(["Male", "Female", "Unisex"]);
    setSortOption("");
    if (products) {
      setFilteredProducts(products);
    }
    setVisibleCount(4);
    toast.success("Removed all filters!");
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleGenderChange = (gender: string) => {
    setSelectedGenders((prev) =>
      prev.includes(gender)
        ? prev.filter((g) => g !== gender)
        : [...prev, gender]
    );
  };

  const handleChange = (_event: Event | null, newValue: number | number[]) => {
    setPriceRange(newValue as number[]);
  };

  return (
    <>
      {/* ✅ Canonical Tag */}
      <Head>
        <link
          rel="canonical"
          href="https://www.yoursite.com/best-sellers"
        />
      </Head>

      <div className="mt-3 h-[calc(100vh_-_186px)] max-w-screen-2xl w-full mx-auto px-4">
        <div className="fixed top-[100px] left-0 right-0 w-full h-[4px] z-2">
          {(isLoading || isFetching) && (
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

        <div className="flex flex-col items-center text-center md:my-8 my-6">
          <h1 className="md:text-[36px] text-[24px] font-semibold text-black tracking-wide">
            BEST SELLERS
          </h1>
          <p className="mt-4 md:text-[16px] text-[14px] text-center text-gray-600 md:w-1/2 w-full">
            Discover our most-loved products that have become customer favorites. Each item has earned its place through proven results and consistent satisfaction.
          </p>
        </div>

        <div className="md:hidden flex gap-3 my-4 px-1">
          <FilterModal
            price={priceRange}
            categories={selectedCategories}
            genders={selectedGenders}
            handlePrice={handleChange}
            handleGenders={handleGenderChange}
            handleCategories={handleCategoryChange}
            applyFilters={applyFilters}
            removeAllFilters={removeAllFilters}

          />
          <SortModal selectedSort={sortOption} onSortChange={handleSortChange} />
        </div>

        {isLoading && (
          <div className="flex my-2 mx-auto w-[90%] max-w-[775px] flex-col gap-3">
            <Skeleton variant="rounded" height={150} />
            <Skeleton variant="rounded" height={150} />
            <Skeleton variant="rounded" height={150} />
          </div>
        )}
        {!isLoading && filteredProducts.length === 0 && (
          <div className="text-[18px] font-medium mx-5 text-primary my-5">
            Sorry, nothing found with these filters 😕. Try other filters.
          </div>
        )}

        <div className="md:flex w-full">
          <div className="sm:h-[40%] md:w-[260px] hidden md:block">
            <Filter
              show={true}
              price={priceRange}
              categories={selectedCategories}
              genders={selectedGenders}
              sortOption={sortOption}
              handlePrice={handleChange}
              handleGenders={handleGenderChange}
              handleCategories={handleCategoryChange}
              handleSort={handleSortChange}
              applyFilters={applyFilters}
              removeAllFilters={removeAllFilters}
              toggleFilter={() => {}}
            />
          </div>
          <div>
            <div className="px-0 md:px-4 text-[16px] text-gray-500 pb-4 md:pb-0 hidden md:block">
              Showing {filteredProducts.length} Products
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-6 max-w-[1400px] mx-auto p-0 md:p-4 pb-20 md:pb-10">
              {filteredProducts.slice(0, visibleCount).map((product, index) => (
                <NewArrivalItem item={product} key={index} colorkey={index} />
              ))}
            </div>
          </div>
        </div>

        <div ref={loadMoreRef} className="h-4"></div>
      </div>
    </>
  );
};

export default Page;
