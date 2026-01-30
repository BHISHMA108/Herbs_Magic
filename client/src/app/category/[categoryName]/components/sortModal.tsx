import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  IconButton,
  Radio,
  RadioGroup,
  FormControlLabel,
  Typography,
  Slide,
} from '@mui/material';
import { TransitionProps } from '@mui/material/transitions';
import { X, ArrowUpDown as SortIcon } from 'lucide-react';

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

interface SortOption {
  id: string;
  label: string;
}

const sortOptions: SortOption[] = [
  { id: 'price_low_high', label: 'Price: Low to High' },
  { id: 'price_high_low', label: 'Price: High to Low' },
  { id: 'newest', label: 'Newest First' },
  { id: 'popularity', label: 'Popularity' },
];

interface SortModalProps {
  selectedSort: string;
  onSortChange: (sortId: string) => void;
}

const SortModal: React.FC<SortModalProps> = ({
  selectedSort,
  onSortChange,
}) => {
  const [open, setOpen] = React.useState(false);
  const [tempSort, setTempSort] = React.useState(selectedSort);

  const handleOpen = () => {
    setTempSort(selectedSort);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleApplySort = () => {
    onSortChange(tempSort);
    handleClose();
  };

  return (
    <>
      <Button
        variant="outlined"
        onClick={handleOpen}
        className="md:hidden flex-1 border border-[#003334] rounded-md py-2 px-4 text-sm font-medium text-[#003334] flex items-center justify-center gap-2"
        sx={{ textTransform: 'none', color: '#003334', borderColor: '#003334' }}
      >
        <SortIcon className="w-5 h-5" /> Sort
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
            height: '50%',
            maxHeight: '80%',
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
          <Typography variant="h6">Sort By</Typography>
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{ p: 1 }}
          >
            <X size={20} />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 2, pb: 4 }}>
          <RadioGroup
            value={tempSort}
            onChange={(e) => setTempSort(e.target.value)}
          >
            {sortOptions.map((option) => (
              <FormControlLabel
                key={option.id}
                value={option.id}
                control={<Radio sx={{
                  color: '#003334',
                  '&.Mui-checked': { color: '#003334' },
                }} />}
                label={option.label}
                sx={{
                  py: 1,
                  borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
                  width: '100%',
                  margin: 0,
                }}
              />
            ))}
          </RadioGroup>

          {/* Action Button */}
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
            <Button
              variant="contained"
              fullWidth
              onClick={handleApplySort}
              sx={{
                textTransform: 'none',
                backgroundColor: '#003334',
                '&:hover': { backgroundColor: '#002822' },
              }}
            >
              Apply
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SortModal;
