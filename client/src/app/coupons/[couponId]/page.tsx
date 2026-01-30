"use client";
import { newArrivalProduct } from "@/types/types";
import axios from "axios";
import React from "react";
import { useQuery } from "react-query";
import NewArrivalItem from "@/app/newArrivals/components/NewArrivalItem";
import { LinearProgress, Skeleton, dividerClasses } from "@mui/material";
import FilterButton from "@/app/newArrivals/components/FilterButton";
import toast from "react-hot-toast";
import Image from "next/image";
import { useParams } from "next/navigation";

const Page = () => {
  const params = useParams();
  const id = params.couponId;
  const [filteredProducts, setFilteredProducts] = React.useState<
    newArrivalProduct[]
  >([]);
  const [priceRange, setPriceRange] = React.useState<number[]>([0, 6000]);
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([
    "Skin Care",
    "Face Care",
    "Hair Care",
    "Fragrance",
  ]);
  const [selectedGenders, setSelectedGenders] = React.useState<string[]>([
    "Male",
    "Female",
    "Unisex",
  ]);

  const handleCategoryChange = (category: string) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleGenderChange = (gender: string) => {
    if (selectedGenders.includes(gender)) {
      setSelectedGenders(selectedGenders.filter((c) => c !== gender));
    } else {
      setSelectedGenders([...selectedGenders, gender]);
    }
  };

  const handleChange = (event: Event, newValue: number | number[]) => {
    setPriceRange(newValue as number[]);
  };

  const filterProducts = () => {
    if (products && products.length > 0) {
      const filProdts = products.filter((product) => {
        const categoryMatch = selectedCategories.includes(
          product.productDomain.name
        );
        const priceMatch = isPriceMatch(product);
        const genderMatch = selectedGenders.includes(product.genderTarget);

        return categoryMatch && priceMatch && genderMatch;
      });
      setFilteredProducts(filProdts);
    }
  };
  const isPriceMatch = (product: newArrivalProduct) => {
    let min = Math.min(...priceRange);
    let max = Math.max(...priceRange);

    return product.mrpPrice >= min && product.mrpPrice <= max;
  };

  const {
    data: products,
    isLoading,
    isFetching,
  } = useQuery<newArrivalProduct[], Error>(["offerProducts"], async () => {
    let res = await axios.get("/api/offers/" + id);
    return res.data.applicableProducts;
  });

  React.useEffect(() => {
    if (products && products.length > 0) {
      setFilteredProducts(products);
    }
  }, [products]);

  const applyFilters = () => {
    filterProducts();
    toast.success("Applied Filters !");
  };
  const removeAllFilters = () => {
    setPriceRange([0, 6000]);
    setSelectedCategories(["Hair Care", "Face Care", "Skin Care", "Fragrance"]);
    setSelectedGenders(["Male", "Female", "Unisex"]);
    if (products && products.length > 0) {
      setFilteredProducts(products);
    }
    toast.success("Removed all filters!");
  };

  return (
    <>
      {/* Mobile */}
      <div className="mt-3 h-[calc(100vh_-_186px)] overflow-auto md:hidden grid">
        <div className="fixed top-[70px] left-0 right-0 w-full h-[4px] z-2">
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
        <div className="w-[100%] flex items-center justify-center">
          <Image
            src={"/images/banner-face-new.jpg"}
            width={100}
            height={100}
            alt="Image"
            quality={100}
            unoptimized
            className="rounded-[10px] w-[80%] my-3"
          />
        </div>
        <div className="flex justify-between ">
          <div className="flex items-center flex-grow">
            <hr className="border-[1px] text-[#484a498c] opacity-[0.55] w-full" />
          </div>
          <div className="mx-3 text-[30px] font-semibold tracking-[1.75px] text-primary">
            SHOP
          </div>
          <div className="flex items-center flex-grow">
            <hr className="border-[1px] text-[#484a498c] opacity-[0.55] w-full" />
          </div>
        </div>

        {isLoading && (
          <div className="text-[18px] font-medium mx-5 text-primary my-5">
            Your products are on the way....
          </div>
        )}
        {isLoading && (
          <>
            <div className="flex my-2 mx-auto w-[90%] max-w-[775px] flex-col gap-3">
              <Skeleton variant="rounded" height={150} />
              <Skeleton variant="rounded" height={150} />
              <Skeleton variant="rounded" height={150} />
            </div>
          </>
        )}
        {products && !isLoading && filteredProducts.length === 0 && (
          <div className="text-[18px] font-medium mx-5 text-primary my-5">
            Sorry, Nothing found with these filters &#128543;..... Try another
            filters
          </div>
        )}
        {/* New Arrival Items */}
        <div className="relative  min-[775px]:w-[750px] ">
          <div className="flex flex-col gap-4 my-5 mb-[100px] grid md:grid-cols-2">
            {filteredProducts?.map((product, index) => (
              <NewArrivalItem item={product} key={index} colorkey={index} />
            ))}
          </div>
        </div>

        {/* Filter Button */}
        <FilterButton
          price={priceRange}
          categories={selectedCategories}
          genders={selectedGenders}
          handlePrice={handleChange}
          handleCategories={handleCategoryChange}
          handleGenders={handleGenderChange}
          applyFilters={applyFilters}
          removeAllFilters={removeAllFilters}
        />
      </div>
      {/* Web */}
      <div className="mt-3 h-[calc(100vh_-_186px)] overflow-auto hidden md:grid">
        <div className="fixed top-[70px] left-0 right-0 w-full h-[4px] z-2">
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
        <div className="w-[100%] flex items-center justify-center">
          <Image
            src={"/images/banner-face-new.jpg"}
            width={100}
            height={100}
            alt="Image"
            quality={100}
            unoptimized
            className="rounded-[10px] w-[80%] my-3"
          />
        </div>

        <div className="flex justify-between ">
          <div className="flex items-center flex-grow">
            <hr className="border-[1px] text-[#484a498c] opacity-[0.55] w-full" />
          </div>
          <div className="mx-3 text-[30px] font-semibold tracking-[1.75px] text-primary">
            SHOP
          </div>
          <div className="flex items-center flex-grow">
            <hr className="border-[1px] text-[#484a498c] opacity-[0.55] w-full" />
          </div>
        </div>

        {isLoading && (
          <div className="text-[18px] font-medium mx-5 text-primary my-5">
            Your products are on the way....
          </div>
        )}
        {isLoading && (
          <>
            <div className="flex my-2 mx-auto w-[90%] max-w-[775px] flex-col gap-3">
              <Skeleton variant="rounded" height={150} />
              <Skeleton variant="rounded" height={150} />
              <Skeleton variant="rounded" height={150} />
            </div>
          </>
        )}
        {products && !isLoading && filteredProducts.length === 0 && (
          <div className="text-[18px] font-medium mx-5 text-primary my-5">
            Sorry, Nothing found with these filters &#128543;..... Try another
            filters
          </div>
        )}
        {/* New Arrival Items */}
        <div className="flex justify-between">
          {/* Filter Button */}
          <div className="md:w-[30%]">
            <FilterButton
              price={priceRange}
              categories={selectedCategories}
              genders={selectedGenders}
              handlePrice={handleChange}
              handleCategories={handleCategoryChange}
              handleGenders={handleGenderChange}
              applyFilters={applyFilters}
              removeAllFilters={removeAllFilters}
            />
          </div>
          <div className="w-[70%] ">
            <div className="flex flex-col my-5 gap-y-4 mb-[20px] grid grid-cols-2 w-[70%] checked mx-auto">
              {filteredProducts?.map((product, index) => (
                <NewArrivalItem item={product} key={index} colorkey={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
