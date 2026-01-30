'use client'
import { exploreProducttype } from '@/types/types';
import { LinearProgress } from '@mui/material';
import axios from 'axios';
import React from 'react'
import toast from 'react-hot-toast';
import { useQuery } from 'react-query';
import NewArrivalItem from '../newArrivals/components/NewArrivalItem';
import FilterButton from '../newArrivals/components/FilterButton';
import Filter from '../newArrivals/components/Filter';

const Page = () => {
    const [filteredProducts, setFilteredProducts] = React.useState<exploreProducttype[]>([])
    const [priceRange, setPriceRange] = React.useState<number[]>([0, 5000]);
    const [selectedCategories, setSelectedCategories] = React.useState<string[]>(['Skin Care', 'Face Care', 'Hair Care', 'Fragrance'])
    const [selectedGenders, setSelectedGenders] = React.useState<string[]>(['Male', 'Female', 'Unisex'])

    const handleCategoryChange = (category: string) => {
        if (selectedCategories.includes(category)) {
            setSelectedCategories(selectedCategories.filter((c) => c !== category));
        } else {
            setSelectedCategories([...selectedCategories, category]);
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

    const filterProducts = () => {
        if (products && products.length > 0) {
            const filProdts = products.filter((product) => {
                const categoryMatch = selectedCategories.includes(product.productDomain.name)
                const priceMatch = isPriceMatch(product)
                const genderMatch = selectedGenders.includes(product.genderTarget)

                return (categoryMatch && priceMatch && genderMatch)
            });
            setFilteredProducts(filProdts)
        }
    }
    const isPriceMatch = (product: exploreProducttype) => {
        let min = Math.min(...priceRange)
        let max = Math.max(...priceRange)

        return (((product.mrpPrice >= min) && (product.mrpPrice <= max)))
    }

    const {
        data: products,
        isLoading,
        isFetching,
    } = useQuery<exploreProducttype[], Error>(
        ["exploreProducts"],
        async () => {
            let res = await axios.get("api/exploreProducts/");
            return res.data;
        },
    );
    React.useEffect(()=>{
        if(products && products.length > 0){
            setFilteredProducts(products)
        }
    },[products])


    const applyFilters = ()=>{
        filterProducts()
        toast.success('Applied Filters !')
    }
    const removeAllFilters = ()=>{
        setPriceRange([0,6000])
        setSelectedCategories(['Hair Care', 'Face Care', 'Skin Care', 'Fragrance'])
        setSelectedGenders(['Male','Female', 'Unisex'])
        if(products && products.length > 0){
            setFilteredProducts(products)
        }
        toast.success('Removed all filters!')
    }

    return (
      <div className="mt-3 h-[calc(100vh_-_186px)] overflow-auto">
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
        <div className="flex justify-between ">
          <div className="flex items-center flex-grow">
            <hr className="border-[1px] text-[#484a498c] opacity-[0.55] w-full" />
          </div>
          <div className="mx-3 text-[30px] font-semibold tracking-[1.75px] text-primary">
            EXPLORE PRODUCTS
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
        {products && !isLoading && filteredProducts.length === 0 && (
          <div className="text-[18px] font-medium mx-5 text-primary my-5">
            Sorry, Nothing found with these filters &#128543;..... Try another
            filters
          </div>
        )}
        {/* New Arrival Items */}
        <div className="w-full flex">
          <div className="hidden w-[30%] md:block">
            <Filter
              show={true}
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
          <div className="flex sm:justify-center flex-col m-5 h-[60%] md:ml-[0] md:hidden flex">
            {filteredProducts?.map((product, index) => (
              <NewArrivalItem item={product} key={index} colorkey={index} />
            ))}
          </div>
          <div className="flex flex-col my-5 gap-y-4 mb-[20px] grid grid-cols-2 w-[70%] checked mx-auto md:grid hidden">
            {filteredProducts?.map((product, index) => (
              <NewArrivalItem item={product} key={index} colorkey={index} />
            ))}
          </div>
        </div>

        {/* Filter Button */}
        <div className="sm:hidden">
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
      </div>
    );
}

export default Page