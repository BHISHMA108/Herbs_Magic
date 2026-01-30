import React from "react";
import Filter from "./Filter";
interface FilterButtonProps {
  price: number[];
  categories: string[];
  genders: string[];
  handleGenders: (val: string) => void;
  handlePrice: (event: Event, newValue: number | number[]) => void;
  handleCategories: (val: string) => void;
  applyFilters: () => void;
  removeAllFilters: () => void;
}
const FilterButton: React.FC<FilterButtonProps> = ({
  price,
  categories,
  genders,
  handleGenders,
  handlePrice,
  handleCategories,
  applyFilters,
  removeAllFilters,
}) => {
  const [showFilter, setShowFilter] = React.useState<true | false>(false);
  return (
    <>
      {/* Mobile */}
      <div className="bg-bg-light sm:hidden fixed bottom-0 w-full flex items-center justify-center py-3 z-[2001] md:hidden flex">
        <button
          className="block text-[28px] tracking-[1.5px]  px-[60px] py-1 bg-primary rounded-full text-white"
          onClick={() => setShowFilter(true)}
        >
          Filter
        </button>
      </div>
{/* Desktop */}
      <div className="bg-bg-light sm:hidden fixed bottom-0 w-full flex items-center justify-center py-3 z-[2001] hidden ">
        <button
          className="block text-[28px] tracking-[1.5px]  px-[60px] py-1 bg-primary rounded-full text-white"
          onClick={() => setShowFilter(true)}
        >
          Filter
        </button>
      </div>

      <Filter
        show={showFilter}
        toggleFilter={setShowFilter}
        price={price}
        categories={categories}
        genders={genders}
        handlePrice={handlePrice}
        handleCategories={handleCategories}
        handleGenders={handleGenders}
        applyFilters={applyFilters}
        removeAllFilters={removeAllFilters}
        sortOption=""
        handleSort={() => { }}
      />
    </>
  );
};

export default FilterButton;
