'use client'
import { Producttype } from '@/types/types';
import axios from 'axios';
import React from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useQuery } from 'react-query'
import Category from './components/Category2';
import { LinearProgress, Skeleton, dividerClasses } from '@mui/material';
import FilterButton from './components/FilterButton';
import toast from 'react-hot-toast';
import Filter from './components/Filter';
import Link from "next/link";

// interface category2Props {
//     item: newArProduct;
//     colorkey: number;
//   }
const Page = () => {
    const params = useParams();
    let categoryName: string = params.categoryName as string
    categoryName = categoryName.replace(/%20/g, " ");
    const [filteredProducts, setFilteredProducts] = React.useState<Producttype[]>([])
    const [priceRange, setPriceRange] = React.useState<number[]>([0, 5000]);
    const [selectedCategories, setSelectedCategories] = React.useState<string[]>([categoryName])
    const [selectedGenders, setSelectedGenders] = React.useState<string[]>(['Male', 'Female', 'Unisex'])

    const handleCategoryChange = (category: string) => {
        if (selectedCategories.includes(category)) {
        } else {
            setSelectedCategories([category]);
        }
    };

    const handleGenderChange = (gender: string) => {
        if (selectedGenders.includes(gender)) {
            setSelectedGenders(selectedGenders.filter((c) => c !== gender))
        } else {
            setSelectedGenders([...selectedGenders, gender])
        }
    }

    const handleChange = (event: Event, newValue: number | number[]) => {
        setPriceRange(newValue as number[]);
    };

    const normalizeCategory = (category: any) => {
        if (typeof category !== 'string') return ''; // Handle potential non-string values
        return category.toLowerCase().replace(/\s+/g, ''); // Convert to lowercase and remove all spaces
    };

    const filterProducts = () => {
        if (products && products.length > 0) {
            // Normalize selected categories *once*
            const normalizedSelectedCategories = selectedCategories.map(normalizeCategory);

            const filProdts = products.filter((product) => {
                // Ensure product.category is an array and normalize each category within it
                const productCategories = Array.isArray(product.category) ? product.category : [product.category];
                const normalizedProductCategories = productCategories.map(normalizeCategory);

                // Check if any normalized selected category exists in the normalized product categories
                const categoryMatch = normalizedSelectedCategories.some(normSelCat =>
                    normalizedProductCategories.includes(normSelCat)
                );

                const priceMatch = isPriceMatch(product);
                const genderMatch = selectedGenders.includes(product.genderTarget);

                return (categoryMatch && priceMatch && genderMatch);
            });
            setFilteredProducts(filProdts);
        }
    }
    const isPriceMatch = (product: Producttype) => {
        let min = Math.min(...priceRange)
        let max = Math.max(...priceRange)

        return (((product.mrpPrice >= min) && (product.mrpPrice <= max)))
    }

    const {
        data: products,
        isLoading,
        isFetching,
    } = useQuery<Producttype[], Error>(
        ["products"],
        async () => {
            let res = await axios.get("/api/allProducts/");
            return res.data.reverse();
        },
    );
    const applyFilters = () => {
        filterProducts()
        toast.success('Applied Filters !')
    }
    const removeAllFilters = () => {
        setPriceRange([0, 5000])
        setSelectedCategories([])
        setSelectedGenders(['Male', 'Female', 'Unisex'])
        if (products && products.length > 0) {
            setFilteredProducts(products)
        }
        toast.success('Removed all filters!')
    }

    React.useEffect(() => {


        if (products && products.length > 0) {

            //  setSelectedCategories([categoryName])
            handleCategoryChange
            //  console.log(selectedCategories)
            applyFilters()
        }
    }, [products])



    return (
        <div className='mt-3 h-[calc(100vh_-_186px)] max-w-screen-2xl w-full mx-auto px-4'>
            <div className='fixed top-[70px] left-0 right-0 w-full h-[4px] z-2'>
                {(isLoading || isFetching) && (
                    <LinearProgress sx={{
                        backgroundColor: '#EAEEB9',
                        '& .MuiLinearProgress-bar': {
                            backgroundColor: '#24423A'
                        }
                    }} />)}
            </div >
            <div className="flex flex-col items-center text-center md:my-8 my-6">
                {/* Category Title */}
                <h1 className="md:text-[36px] text-[24px] font-semibold text-black tracking-wide">
                    {selectedCategories || "Categories"}
                </h1>

                {/* Description */}
                <p className="mt-4 md:text-[16px] text-[14px] text-center text-gray-600 md:w-1/2 w-full">
                    Shop our efficacious, transparent, and research-backed range of products.
                    Each product is formulated to target your specific Problem.
                </p>
            </div>


            {isLoading && (
                <div className="text-[18px] font-medium mx-5 text-primary my-5">
                    Products are on the way...
                </div>
            )}
            {products &&
                products.length > 0 &&
                !isLoading &&
                filteredProducts.length === 0 && (
                    <div className="text-[18px] font-medium mx-5 text-primary my-5">
                        Sorry, nothing found with these filters 😕. Try other filters.
                    </div>
                )}
            {!isLoading && !isFetching && products && products.length === 0 && (
                <div className="ml-[10px] text-xl font-medium ">
                    No products in this category 😕!{" "}
                    <Link href={"/"} className="underline cursor-pointer">
                        Home
                    </Link>
                </div>
            )}

            {/* New Arrival Items */}


            <div className="md:flex w-full">
                <div className="sm:h-[40%] md:w-[260px] hidden md:block ">
                    <Filter
                        show={true}
                        price={priceRange}
                        categories={selectedCategories}
                        genders={selectedGenders}
                        handlePrice={handleChange}
                        handleCategories={handleCategoryChange}
                        handleGenders={handleGenderChange}
                        sortOption=""
                        handleSort={() => { }}
                        applyFilters={applyFilters}
                        toggleFilter={() => { }}
                        removeAllFilters={removeAllFilters} />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-6 max-w-[1400px] mx-auto p-0 md:p-4 pb-20 md:pb-10">
                    {filteredProducts?.map((product, index) => (
                        <Category item={product} key={index} colorkey={index} />
                    ))}
                </div>
            </div>

            {/* Filter Button */}
            <div className='md:hidden'>
                <FilterButton price={priceRange} categories={selectedCategories} genders={selectedGenders} handlePrice={handleChange} handleCategories={handleCategoryChange} handleGenders={handleGenderChange} applyFilters={applyFilters} removeAllFilters={removeAllFilters} />
            </div>


        </div>
    )
}

export default Page
