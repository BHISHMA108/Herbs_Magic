// app\category\[categoryName]\components\FilterButton.tsx
import React, { Dispatch, SetStateAction } from 'react'
import Filter, { FilterProps } from './Filter'

interface FilterButtonProps {
  price: number[]
  genders: string[]
  handleGenders: (val: string) => void
  handlePrice: (event: Event, newValue: number | number[]) => void
  applyFilters: () => void
  removeAllFilters: () => void
  categories: string[];
  sortOption: string;
  handleCategories: (val: string) => void;
  handleSort: (val: string) => void;
}

const FilterButton: React.FC<FilterButtonProps> = ({
  price,
  genders,
  handleGenders,
  handlePrice,
  applyFilters,
  removeAllFilters,
  categories,
  sortOption,
  handleCategories,
  handleSort
}) => {
  const [showFilter, setShowFilter] = React.useState<boolean>(false);

  return (
    <>
      <div className='bg-bg-light sm:hidden fixed bottom-0 w-full flex items-center justify-center py-3 z-[2001] '>
        <button className='text-[28px] tracking-[1.5px]  px-[60px] py-1 bg-primary rounded-full text-white' onClick={() => setShowFilter(true)}>Filter</button>
      </div>

      <Filter
        show={showFilter}
        toggleFilter={setShowFilter}
        price={price}
        genders={genders}
        handlePrice={handlePrice}
        handleGenders={handleGenders}
        applyFilters={applyFilters}
        removeAllFilters={removeAllFilters}
        categories={categories}
        sortOption={sortOption}
        handleCategories={handleCategories}
        handleSort={handleSort}
      />

    </>
  )
}

export default FilterButton