// app\category\[categoryName]\components\Filter.tsx
import React, { Dispatch, SetStateAction } from "react";
import {
  Button,
  Checkbox,
  FormControlLabel,
  Slider,
  Typography,
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";

export interface FilterProps { // Exported FilterProps interface
  price: number[];
  toggleFilter: Dispatch<SetStateAction<boolean>>; // Added toggleFilter prop
  categories: string[];
  genders: string[];
  show: boolean;
  sortOption: string;
  handleGenders: (val: string) => void;
  handlePrice: (event: Event, newValue: number | number[]) => void;
  handleCategories: (val: string) => void; // Modified to handle single category change
  handleSort: (val: string) => void;
  applyFilters: () => void;
  removeAllFilters: () => void;
}


const Filter: React.FC<FilterProps> = ({
  price,
  categories,
  genders,
  show,
  sortOption,
  handleGenders,
  handlePrice,
  handleCategories,
  handleSort,
  applyFilters,
  removeAllFilters,
}) => {
  if (!show) return null;

  const handleCategoryChange = (category: string) => {
    handleCategories(category);
  };

  const handleGenderChange = (gender: string) => {
    handleGenders(gender);
  };

  return (
    <div className="flex flex-col gap-6 p-6 pt-0 border-gray-300 rounded-md w-64">
      {/* Sort by */}
      <div className="flex flex-col gap-2">
        <Typography variant="h6" className="font-bold text-[#003334] ">
          Sort by
        </Typography>
        <FormControl fullWidth>
          <Select
            value={sortOption}
            onChange={(e) => handleSort(e.target.value)}
            displayEmpty
            renderValue={(selected) => {
              if (!selected) {
                return <span className="text-gray-400">Sort by price</span>;
              }
              return selected === "price_low_high"
                ? "Price - Low to High"
                : "Price - High to Low";
            }}
            sx={{
              color: "#003334",
              ".MuiOutlinedInput-notchedOutline": {
                borderColor: "#003334",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#003334",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#003334",
              },
            }}
          >
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value="price_low_high">Price - Low to High</MenuItem>
            <MenuItem value="price_high_low">Price - High to Low</MenuItem>
          </Select>
        </FormControl>
      </div>

      {/* Categories */}
      <div className="flex flex-col gap-2">
        <Typography variant="h6" className="font-bold text-[#003334]">
          Category
        </Typography>
        {["Best Seller", "Face Care", "Skin Care", "Hair Care"].map(
          (category) => (
            <FormControlLabel
              key={category}
              control={
                <Checkbox
                  checked={categories.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                  sx={{
                    color: "#003334",
                    "&.Mui-checked": { color: "#003334" },
                  }}
                />
              }
              label={category}
            />
          )
        )}
      </div>

      {/* Gender */}
      <div className="flex flex-col gap-2">
        <Typography variant="h6" className="font-bold text-[#003334]">
          Gender
        </Typography>
        {["Male", "Female", "Unisex"].map((gender) => (
          <FormControlLabel
            key={gender}
            control={
              <Checkbox
                checked={genders.includes(gender)}
                onChange={() => handleGenderChange(gender)}
                sx={{
                  color: "#003334",
                  "&.Mui-checked": { color: "#003334" },
                }}
              />
            }
            label={gender}
          />
        ))}
      </div>

      {/* Price Range */}
      <div className="flex flex-col gap-2">
        <Typography variant="h6" className="font-bold text-[#003334]">
          Price Range
        </Typography>
        <Slider
          value={price}
          onChange={handlePrice}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => `₹${value}`}
        min={0}
        max={1000}
        sx={{
          color: "#003334",
        }}
        />
        <div className="flex justify-between">
          <Typography variant="body2">₹{price[0]}</Typography>
          <Typography variant="body2">₹{price[1]}</Typography>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between">
        <Button
          onClick={removeAllFilters}
          sx={{ textTransform: "none", color: "#003334" }}
        >
          Remove All
        </Button>
        <Button
          onClick={applyFilters}
          variant="contained"
          sx={{
            textTransform: "none",
            backgroundColor: "#003334",
            "&:hover": { backgroundColor: "#002822" },
          }}
        >
          Apply
        </Button>
      </div>
    </div>
  );
};

export default Filter;