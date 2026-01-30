"use client";
import { CategoryItemtype } from "@/types/types";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { useQuery } from "react-query";
import { useSelector } from "react-redux";
import { LinearProgress } from "@mui/material";
import Link from "next/link";
import CategoryItemMain from "./components/categoryItem";
import toast from "react-hot-toast";
import Filter from "./components/Filter";
import FilterModal from "./components/FilterModal";
import SortModal from "./components/sortModal";

const LazyCategoryItem: React.FC<{
  categoryItem: CategoryItemtype;
  index: number;
  refetch: () => void;
  isFetching: boolean;
}> = ({ categoryItem, index, refetch, isFetching }) => {
  const [isInView, setIsInView] = useState(false);
  const itemRef = useRef<HTMLDivElement | null>(null);

  const handleIntersection = useCallback((entries: IntersectionObserverEntry[]) => {
    const [entry] = entries;
    if (entry.isIntersecting) {
      setIsInView(true);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersection, {
      root: null,
      threshold: 0.2,
    });

    const currentItemRef = itemRef.current;

    if (currentItemRef) {
      observer.observe(currentItemRef);
    }

    return () => {
      if (currentItemRef) {
        observer.unobserve(currentItemRef);
      }
    };
  }, [handleIntersection]);

  return (
    <div ref={itemRef} style={{ minHeight: "100px" }}>
      {isInView && (
        <CategoryItemMain
          categoryItem={categoryItem}
          refetch={refetch}
          isFetching={isFetching}
          colorkey={index}
        />
      )}
    </div>
  );
};

const Page = () => {
  const params = useParams();
  let categoryName: string = decodeURIComponent(params.categoryName as string);

  const [filteredProducts, setFilteredProducts] = useState<CategoryItemtype[]>([]);
  const [priceRange, setPriceRange] = useState<number[]>([0, 1000]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "Skin Care", "Face Care", "Hair Care", "Herbs"
  ]);
  const [selectedGenders, setSelectedGenders] = useState<string[]>([
    "Male", "Female", "Unisex"
  ]);
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [sortOption, setSortOption] = useState("");

  const loadMoreRef = useRef<HTMLDivElement>(null);
  const { isLoading: wishListLoading } = useSelector((state: any) => state.wishlist);

  const fetchAllCategoryData = async () => {
    try {
      const categories = ["Hair Care", "Skin Care", "Face Care", "Herbs"];
      const requests = categories.map((cat) =>
        axios.get("/api/category/" + encodeURIComponent(cat))
      );
      const responses = await Promise.all(requests);
      return responses.flatMap((res) => res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch all category products");
      return [];
    }
  };

  const {
    data: products,
    isLoading,
    isFetching,
    refetch,
  } = useQuery<CategoryItemtype[], Error>(
    ["categoryWise", categoryName],
    async () => {
      if (categoryName.toLowerCase() === "all products") {
        return await fetchAllCategoryData();
      }
      try {
        const response = await axios.get("/api/category/" + categoryName);
        return response.data;
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch products");
        return [];
      }
    },
    {
      cacheTime: 0,
    }
  );

  const sortProducts = (
    products: CategoryItemtype[],
    sortId: string
  ): CategoryItemtype[] => {
    const sortedProducts = [...products];
    switch (sortId) {
      case "price_low_high":
        return sortedProducts.sort((a, b) => a.sellingPrice - b.sellingPrice);
      case "price_high_low":
        return sortedProducts.sort((a, b) => b.sellingPrice - a.sellingPrice);
      default:
        return sortedProducts;
    }
  };

  const filterProducts = useCallback(() => {
    if (!products) return;

    const isPriceMatch = (product: CategoryItemtype) => {
      const [min, max] = priceRange;
      return product.sellingPrice >= min && product.sellingPrice <= max;
    };

    const filtered = products.filter((product) => {
      const categoryMatch =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.productDomain?.name || "");
      const priceMatch = isPriceMatch(product);
      const genderMatch =
        selectedGenders.length === 0 ||
        selectedGenders.includes(product.genderTarget || "");
      return categoryMatch && priceMatch && genderMatch;
    });

    const sortedAndFiltered = sortProducts(filtered, sortOption);
    setFilteredProducts(sortedAndFiltered);
  }, [products, priceRange, selectedCategories, selectedGenders, sortOption]);

  useEffect(() => {
    if (products) {
      filterProducts();
    }
  }, [products, filterProducts]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // setVisibleCount((prev) => prev + 3);
        }
      },
      { threshold: 0.5 }
    );

    const refElement = loadMoreRef.current;
    if (refElement) observer.observe(refElement);
    return () => {
      if (refElement) observer.unobserve(refElement);
    };
  }, []);

  const handleSortChange = (newSort: string) => {
    setSortOption(newSort);
    toast.success("Sort applied!");
  };

  const handleChange = (_event: Event | null, newValue: number | number[]) => {
    setPriceRange(newValue as number[]);
  };

  const applyFilters = () => {
    filterProducts();
    toast.success("Filters applied!");
  };

  const removeAllFilters = () => {
    setPriceRange([0, 1000]);
    setSelectedCategories(["Skin Care", "Face Care", "Hair Care", "Herbs"]);
    setSelectedGenders(["Male", "Female", "Unisex"]);
    setSortOption("");
    toast.success("All filters removed!");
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

  const sidebarTopOffset = "top-[104px]";

  return (
    <div className="mt-3 max-w-screen-2xl w-full mx-auto px-4 relative">
      <div className="fixed top-[100px] left-0 right-0 w-full h-[4px] z-50">
        {(isLoading || isFetching || wishListLoading) && (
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

      <div className="md:flex md:gap-6 lg:gap-8 pt-4">
        <div className={`md:w-[240px] lg:w-[260px] flex-shrink-0 hidden md:block md:sticky ${sidebarTopOffset} h-[calc(100vh_-_120px)] self-start overflow-y-auto`}>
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

        <div className="flex-grow min-w-0">
          <div className="flex flex-col items-center text-center mb-6 md:mb-8 max-w-3xl mx-auto">
            <h1 className="text-[28px] md:text-[36px] font-semibold text-black tracking-wide capitalize">
              {categoryName}
            </h1>
            <p className="mt-4 text-[14px] md:text-[16px] text-gray-600">
              Shop our efficacious, transparent, and research-backed range of skin care products. Each product is formulated to target your specific skin concerns.
            </p>

            {filteredProducts.length > 0 && (
              <div className="text-[16px] text-gray-500 pt-4">
                Showing {filteredProducts.length} Product{filteredProducts.length !== 1 ? "s" : ""}
              </div>
            )}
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
            <div className="text-[18px] font-medium mx-5 text-primary my-5 text-center">
              Products are on the way...
            </div>
          )}
          {!isLoading && products && products.length > 0 && filteredProducts.length === 0 && (
            <div className="text-[18px] font-medium mx-5 text-primary my-5 text-center">
              Sorry, nothing found with these filters 😕. Try other filters or <button onClick={removeAllFilters} className="underline cursor-pointer">reset all</button>.
            </div>
          )}
          {!isLoading && !isFetching && products && products.length === 0 && (
            <div className="ml-[10px] text-xl font-medium text-center my-5">
              No products in this category yet 😕!{" "}
              <Link href={"/"} className="underline cursor-pointer text-blue-600">
                Go Home
              </Link>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-4 lg:gap-6 pb-20 md:pb-10">
            {filteredProducts &&
              filteredProducts.map((categoryItem, index) => (
                <LazyCategoryItem
                  key={categoryItem._id || index}
                  categoryItem={categoryItem}
                  refetch={refetch}
                  isFetching={isFetching}
                  index={index}
                />
              ))}
          </div>

          <div ref={loadMoreRef} style={{ height: "1px" }}></div>
        </div>
      </div>
    </div>
  );
};

export default Page;
