import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';

function valuetext(value: number) {
  return `${value}°C`;
}
interface PrizeSliderProps{
  handlePrice: (event: Event, newValue: number | number[]) => void
  price : number[]
}

const PrizeSlider:React.FC<PrizeSliderProps> = ({handlePrice, price}) => {
  
    return (
      <Box sx={{ width: 300 }}>
        <Slider
          
          max={1000}
          getAriaLabel={() => 'Temperature range'}
          value={price}
          onChange={handlePrice}
          valueLabelDisplay="auto"
          getAriaValueText={valuetext}
          sx={{
            '& .MuiSlider-thumb': {
                color: "#24423A"
            },
            '& .MuiSlider-track': {
                color: "#24423A"
            },
            '& .MuiSlider-rail': {
                color: "#24423A"
            },
            '& .MuiSlider-active': {
                color: "#24423A"
            }
        }} 
        />
      </Box>
    );
}

export default PrizeSlider