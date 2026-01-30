import React from 'react'
import { AiOutlineClose } from 'react-icons/ai'
import PrizeSlider from './PrizeSlider'
interface FilterProps {
    show: boolean
    toggleFilter?: (val: boolean) => void
    price: number[]
    categories: string[]
    genders: string[]
    handleGenders: (val: string) => void
    handlePrice: (event: Event, newValue: number | number[]) => void
    handleCategories: (val: string) => void
    applyFilters: ()=> void
    removeAllFilters: ()=> void
}
const Filter: React.FC<FilterProps> = ({ show, toggleFilter, price, categories, genders, handleCategories, handleGenders, handlePrice , applyFilters, removeAllFilters}) => {

    return (
      <>
        {/* Background */}
        <div
          className={`sm:hidden fixed top-0 bottom-0 left-0 right-0 backdrop-blur-sm bg-[#000000b0 md:hidden flex] bg-opacity-80 z-[2002] ${
            show ? "block" : "hidden"
          }`}
        ></div>

        {/* Filter component */}
        {/* Mobile */}
        <div
          className={`fixed rounded-t-[27px] w-full p-5 sm:top-[20%] sm:left-0 sm:w-[35%] sm:h-[75%] bottom-0 bg-bg-dark sm:bg-[#E0FFE4] flex flex-col gap-1 text-white ease-in-out duration-300  z-[2003] sm:z-[200] border overflow-auto md:hidden  ${
            show ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="text-primary text-[26px] font-semibold tracking-[1.5px]">
            FILTERS
          </div>
          {toggleFilter && (
            <button
              className="cursor-pointer absolute rounded-full p-1 border-[1px] border-primary top-4 right-4 sm:hidden"
              onClick={() => toggleFilter(false)}
            >
              <AiOutlineClose size={25} color="#24423A" />
            </button>
          )}
          {/* Categories Controller */}
          <div className="flex flex-col mb-4 gap-2">
            <div className="text-primary text-[18px] mb-4 tracking-[1px] font-semibold">
              Categories:
            </div>

            <div className="sm:flex flex-col grid mx-4 grid-cols-2 gap-5">
              <button
                className={`${
                  categories.includes("Hair Care")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-6 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleCategories("Hair Care")}
              >
                Hair Care
              </button>
              <button
                className={`${
                  categories.includes("Face Care")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-6 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleCategories("Face Care")}
              >
                Face Care
              </button>
              <button
                className={`${
                  categories.includes("Skin Care")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-6 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleCategories("Skin Care")}
              >
                Skin Care
              </button>
              <button
                className={`${
                  categories.includes("Fragrance")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-6 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleCategories("Fragrance")}
              >
                Fragrance
              </button>
            </div>
          </div>

          {/* Price Range */}
          <div className="flex flex-col gap-2">
            <div className="text-primary text-[18px]  tracking-[1px] font-semibold">
              Price Range:
            </div>
            <div className="w-full flex justify-center items-center">
              <PrizeSlider price={price} handlePrice={handlePrice} />
            </div>
          </div>

          {/* Gender */}
          <div className="flex gap-2 flex-col">
            <div className="text-primary text-[18px]  tracking-[1px] font-semibold">
              Gender:
            </div>
            <div className="flex gap-2">
              <button
                className={`${
                  genders.includes("Male")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-6 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleGenders("Male")}
              >
                Male
              </button>
              <button
                className={`${
                  genders.includes("Female")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-6 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleGenders("Female")}
              >
                Female
              </button>
              <button
                className={`${
                  genders.includes("Unisex")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-6 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleGenders("Unisex")}
              >
                Unisex
              </button>
            </div>
          </div>

          <div className="mx-8 my-4 mt-6 flex flex-row justify-between items-center gap-1">
            <button
              className="cursor-pointer underline text-primary text-[18px]"
              onClick={removeAllFilters}
            >
              Remove All
            </button>
            <button
              className="cursor-pointer underline text-primary text-[18px]"
              onClick={applyFilters}
            >
              Apply
            </button>
          </div>
        </div>

        {/* WEB */}
        <div className=" rounded-t-[27px] w-[90%] p-5 sm:top-[20%] sm:left-0  shadow-md shadow-gray-700 bottom-0 bg-bg-dark sm:bg-[#E0FFE4] flex flex-col gap-1 text-white ease-in-out duration-300  z-[2003] sm:z-[200] border overflow-auto mt-10 hidden md:flex">
          <div className="text-primary text-[26px] font-semibold tracking-[1.5px]">
            FILTERS
          </div>

          {/* Categories Controller */}
          <div className="flex flex-col mb-4 gap-2">
            <div className="text-primary text-[18px] mb-4 tracking-[1px] font-semibold">
              Categories:
            </div>

            <div className="sm:flex flex-col grid mx-4 grid-cols-2 gap-5">
              <button
                className={`${
                  categories.includes("Hair Care")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-6 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleCategories("Hair Care")}
              >
                Hair Care
              </button>
              <button
                className={`${
                  categories.includes("Face Care")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-6 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleCategories("Face Care")}
              >
                Face Care
              </button>
              <button
                className={`${
                  categories.includes("Skin Care")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-6 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleCategories("Skin Care")}
              >
                Skin Care
              </button>
              <button
                className={`${
                  categories.includes("Fragrance")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-6 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleCategories("Fragrance")}
              >
                Fragrance
              </button>
            </div>
          </div>

          {/* Price Range */}
          <div className="flex flex-col gap-2">
            <div className="text-primary text-[18px]  tracking-[1px] font-semibold">
              Price Range:
            </div>
            <div className="w-full flex justify-center items-center">
              <PrizeSlider price={price} handlePrice={handlePrice} />
            </div>
          </div>

          {/* Gender */}
          <div className="flex gap-2 flex-col">
            <div className="text-primary text-[18px]  tracking-[1px] font-semibold">
              Gender:
            </div>
            <div className="flex gap-2">
              <button
                className={`${
                  genders.includes("Male")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-4 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleGenders("Male")}
              >
                Male
              </button>
              <button
                className={`${
                  genders.includes("Female")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-4 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleGenders("Female")}
              >
                Female
              </button>
              <button
                className={`${
                  genders.includes("Unisex")
                    ? "bg-primary border-transparent text-white sm:bg-[#E0FFE4] sm:text-black"
                    : "bg-bg-dark text-primary border-primary sm:text-white sm:bg-primary"
                } text-center border-[1px] border-black px-4 py-2 rounded-full font-medium text-[16px] tracking-[0.8px]`}
                onClick={() => handleGenders("Unisex")}
              >
                Unisex
              </button>
            </div>
          </div>

          <div className="mx-8 my-4 mt-6 flex flex-row justify-between items-center gap-1">
            <button
              className="cursor-pointer underline text-primary text-[18px]"
              onClick={removeAllFilters}
            >
              Remove All
            </button>
            <button
              className="cursor-pointer underline text-primary text-[18px]"
              onClick={applyFilters}
            >
              Apply
            </button>
          </div>
        </div>
      </>
    );
}



export default Filter