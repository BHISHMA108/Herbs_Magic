import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  IconButton,
  Checkbox,
  FormControlLabel,
  Slider,
  Typography,
  Slide,
} from '@mui/material';
import { TransitionProps } from '@mui/material/transitions';
import { SlidersHorizontal as FilterIcon, X } from 'lucide-react';

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

interface FilterModalProps {
  price: number[];
  categories: string[];
  genders: string[];
  handleGenders: (val: string) => void;
  handlePrice: (event: Event, newValue: number | number[]) => void;
  handleCategories: (val: string) => void;
  applyFilters: () => void;
  removeAllFilters: () => void;
}

const FilterModal: React.FC<FilterModalProps> = ({
  price,
  categories,
  genders,
  handleGenders,
  handlePrice,
  handleCategories,
  applyFilters,
  removeAllFilters,
}) => {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleApplyFilters = () => {
    applyFilters();
    handleClose();
  };

  const handleRemoveFilters = () => {
    removeAllFilters();
    handleClose();
  };

  const handleCategoryChange = (category: string) => {
    handleCategories(category);
  };

  const handleGenderChange = (gender: string) => {
    handleGenders(gender);
  };

  return (
    <>
      <Button
        variant="outlined"
        onClick={handleOpen}
        className="md:hidden flex-1 border border-[#003334] rounded-md py-2 px-4 text-sm font-medium text-[#003334] flex items-center justify-center gap-2"
        sx={{ textTransform: 'none', color: '#003334', borderColor: '#003334' }}
      >
        <FilterIcon className="w-5 h-5" /> Filter
      </Button>

      <Dialog
        open={open}
        onClose={handleClose}
        fullScreen
        TransitionComponent={Transition}
        sx={{
          '& .MuiDialog-paper': {
            margin: 0,
            width: '100%',
            height: 'auto',
            maxHeight: '85%',
            position: 'fixed',
            bottom: 0,
            borderTopLeftRadius: '16px',
            borderTopRightRadius: '16px',
            transition: 'all 0.3s ease-in-out',
            overflowY: 'auto',
          },
          '& .MuiBackdrop-root': {
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          },
        }}
      >
        {/* Draggable indicator */}
        <div className="w-full flex justify-center pt-2 pb-1">
          <div className="w-10 h-1 bg-gray-300 rounded-full" />
        </div>

        <DialogTitle
          sx={{
            m: 0,
            p: 2,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
            color: '#003334',
          }}
        >
          <Typography variant="h6">Filters</Typography>
          <IconButton aria-label="close" onClick={handleClose} sx={{ p: 1 }}>
            <X size={20} />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 2, pb: 4 }}>
          <div className="flex flex-col gap-6">
            {/* Sort by */}
            {/*<div className="flex flex-col gap-2">
              <Typography variant="h6" className="font-bold">
                Sort by
              </Typography>
              <Button
                variant="outlined"
                sx={{
                  justifyContent: 'flex-start',
                  textTransform: 'none',
                  color: '#003334',
                  borderColor: '#003334',
                }}
              >
                Price - Low to High
              </Button>
            </div>*/}

            {/* Categories */}
            <div className="flex flex-col gap-2">
              <Typography variant="h6" className="font-bold">
                Category
              </Typography>
              {['Best Seller', 'Face Care', 'Skin Care', 'Hair Care'].map((category) => (
                <FormControlLabel
                  key={category}
                  control={
                    <Checkbox
                      checked={categories.includes(category)}
                      onChange={() => handleCategoryChange(category)}
                      sx={{
                        color: '#003334',
                        '&.Mui-checked': { color: '#003334' },
                      }}
                    />
                  }
                  label={category}
                />
              ))}
            </div>

            {/* Gender */}
            <div className="flex flex-col gap-2">
              <Typography variant="h6" className="font-bold">
                Gender
              </Typography>
              {['Male', 'Female', 'Unisex'].map((gender) => (
                <FormControlLabel
                  key={gender}
                  control={
                    <Checkbox
                      checked={genders.includes(gender)}
                      onChange={() => handleGenderChange(gender)}
                      sx={{
                        color: '#003334',
                        '&.Mui-checked': { color: '#003334' },
                      }}
                    />
                  }
                  label={gender}
                />
              ))}
            </div>

            {/* Price Range */}
            <div className="flex flex-col gap-2">
              <Typography variant="h6" className="font-bold">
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
                  color: '#003334',
                }}
              />
              <div className="flex justify-between">
                <Typography variant="body2">₹{price[0]}</Typography>
                <Typography variant="body2">₹{price[1]}</Typography>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="fixed bottom-0 left-0 right-0 flex justify-between p-4 bg-white border-t ">
              <Button
                onClick={handleRemoveFilters}
                sx={{ textTransform: 'none', color: '#003334' }}
              >
                Remove All
              </Button>
              <Button
                variant="contained"
                onClick={handleApplyFilters}
                sx={{
                  textTransform: 'none',
                  backgroundColor: '#003334',
                  '&:hover': { backgroundColor: '#002822' },
                }}
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FilterModal;
