import React, { useState, useEffect } from 'react';
import { Button, TextField, MenuItem, Select, FormControl } from '@mui/material';
import toast from 'react-hot-toast';
import axios from 'axios';


interface PhoneNumberInputProps {
   onNext: (phone: string) => void;
}


const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({ onNext }) => {
   const [phoneNumber, setPhoneNumber] = useState('');
   const [countryCode, setCountryCode] = useState('+91');
   const [error, setError] = useState('');
   const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  
   // Screen size breakpoints
   const isMobile = screenWidth <= 768;
   const isSmallScreen = screenWidth <= 375;
   const isTinyScreen = screenWidth <= 320;


   // Handle screen size changes
   useEffect(() => {
       const handleResize = () => {
           setScreenWidth(window.innerWidth);
       };
      
       window.addEventListener('resize', handleResize);
       return () => window.removeEventListener('resize', handleResize);
   }, []);


   const sendPhoneOtp = async () => {
       if (!phoneNumber) {
           setError('Please enter a valid phone number');
           return;
       }
      
       const fullPhoneNumber = countryCode + phoneNumber;
       setError('');
       toast('Sending OTP...');
       try {
           const response = await axios.post('/api/generateWpOtp', { number: fullPhoneNumber });
           if (response.data.message) {
               toast.success(response.data.message);
               onNext(fullPhoneNumber);
           }
       } catch (error: any) {
           setError(error.response?.data?.error || 'Failed to send OTP');
       }
   };


   // Mobile view with adaptive sizing
   if (isMobile) {
       return (
           <div className="h-full w-full max-w-[600px] bg-white text-center mx-auto rounded-lg shadow-lg border"
               style={{ padding: isTinyScreen ? 8 : isSmallScreen ? 10 : 12 }}>
               <div style={{
                   maxWidth: isTinyScreen ? 280 : isSmallScreen ? 320 : 400,
                   margin: '0 auto'
               }}>
                   <h2 className="text-black text-2xl font-bold mt-6 mb-3"
                       style={{ fontSize: isTinyScreen ? '1.25rem' : '1.5rem' }}>
                       Login/Signup
                   </h2>
                   <h3 className="text-[#003334] font-semibold mb-1"
                       style={{ fontSize: isTinyScreen ? '1rem' : '1.125rem' }}>
                       Enter your mobile number
                   </h3>
                   <p className="text-gray-600 mb-4"
                       style={{ fontSize: isTinyScreen ? '0.75rem' : '0.875rem' }}>
                       Please confirm your country code and enter your mobile number
                   </p>
                  
                   <div className="mb-4">
                       <div className="flex items-center mb-2" style={{ gap: isTinyScreen ? 4 : 8 }}>
                           <FormControl variant="outlined"
                               style={{
                                   width: isTinyScreen ? '30%' : '25%',
                                   minWidth: isTinyScreen ? 70 : 80
                               }}>
                               <Select
                                   value={countryCode}
                                   onChange={(e) => setCountryCode(e.target.value as string)}
                                   displayEmpty
                                   className="rounded-md"
                                   inputProps={{ 'aria-label': 'Country code' }}
                                   sx={{
                                       height: isTinyScreen ? 40 : 48,
                                       '.MuiOutlinedInput-notchedOutline': {
                                           borderColor: '#ccc'
                                       },
                                       '.MuiSelect-select': {
                                           padding: isTinyScreen ? '8px 8px' : '10px 14px',
                                           fontSize: isTinyScreen ? '0.875rem' : '1rem'
                                       }
                                   }}
                                   MenuProps={{
                                       sx: {
                                           zIndex: 9999,
                                       },
                                       disablePortal: true,
                                   }}
                               >
                                   <MenuItem value="+91">+91</MenuItem>
                                   <MenuItem value="+1">+1</MenuItem>
                                   <MenuItem value="+44">+44</MenuItem>
                                   <MenuItem value="+61">+61</MenuItem>
                               </Select>
                           </FormControl>
                           <TextField
                               placeholder="Mobile number"
                               variant="outlined"
                               fullWidth
                               value={phoneNumber}
                               onChange={(e) => setPhoneNumber(e.target.value)}
                               error={!!error}
                               className="rounded-md flex-1"
                               sx={{
                                   '.MuiOutlinedInput-root': {
                                       height: isTinyScreen ? 40 : 48,
                                   },
                                   '.MuiOutlinedInput-input': {
                                       padding: isTinyScreen ? '8px 10px' : '10px 14px',
                                       fontSize: isTinyScreen ? '0.875rem' : '1rem'
                                   },
                                   '.MuiOutlinedInput-notchedOutline': {
                                       borderColor: '#ccc'
                                   }
                               }}
                           />
                       </div>
                   </div>
                  
                   {error &&
                       <p className="text-[#e31c1c] text-sm mb-2 text-left"
                          style={{ fontSize: isTinyScreen ? '0.75rem' : '0.875rem' }}>
                           {error}
                       </p>
                   }
                  
                   <Button
                       variant="contained"
                       onClick={sendPhoneOtp}
                       className="w-full mb-3 normal-case rounded-md"
                       sx={{
                           backgroundColor: "#003334",
                           color: "white",
                           padding: isTinyScreen ? '8px 0' : '10px 0',
                           fontSize: isTinyScreen ? '0.9rem' : '1rem',
                           "&:hover": {
                               backgroundColor: "#004c4e",
                           },
                           "&:active": {
                               backgroundColor: "#001111",
                           },
                           "&:focus": {
                               backgroundColor: "#003334",
                           },
                       }}
                   >
                       Continue
                   </Button>
               </div>
           </div>
       );
   }
  
   // Desktop view
   return (
       <div className="h-auto w-full max-w-[600px] p-5 rounded-2xl shadow-lg bg-white text-center mx-auto">
           <h2 className="text-black text-2xl font-bold mt-12">Login/Signup</h2>
           <p className="mb-5 text-gray-600 text-base">Enter your phone number</p>
          
           <div className="flex items-center justify-center mb-4 w-4/5 mx-auto gap-2">
               <FormControl variant="outlined" sx={{ width: '25%', minWidth: 80 }}>
                   <Select
                       value={countryCode}
                       onChange={(e) => setCountryCode(e.target.value as string)}
                       displayEmpty
                       className="rounded-md"
                       inputProps={{ 'aria-label': 'Country code' }}
                       sx={{
                           height: 56,
                           '.MuiOutlinedInput-notchedOutline': {
                               borderColor: '#ccc'
                           }
                       }}
                       MenuProps={{
                           sx: {
                               zIndex: 9999,
                           },
                           disablePortal: true,
                       }}
                   >
                       <MenuItem value="+91">+91</MenuItem>
                       <MenuItem value="+1">+1</MenuItem>
                       <MenuItem value="+44">+44</MenuItem>
                       <MenuItem value="+61">+61</MenuItem>
                   </Select>
               </FormControl>
              
               <TextField
                   label="Enter Phone Number"
                   variant="outlined"
                   fullWidth
                   value={phoneNumber}
                   onChange={(e) => setPhoneNumber(e.target.value)}
                   error={!!error}
                   
                   className="flex-1"
                   sx={{
                       '.MuiOutlinedInput-root': {
                           height: 56,
                       },
                       '.MuiOutlinedInput-notchedOutline': {
                           borderColor: '#ccc'
                       }
                   }}
               />
           </div>

           {error && (
            <div className="w-4/5 mx-auto mb-4 text-sm text-left text-[#e31c1c] ">
                {error}
            </div>
        )}
          
           <Button
               variant="contained"
               color="primary"
               onClick={sendPhoneOtp}
               className="text-base py-3 px-5 rounded w-4/5 mx-auto normal-case mb-6"
               sx={{
                   backgroundColor: "#003334",
                   color: "white",
                   "&:hover": {
                       backgroundColor: "#004c4e",
                   },
                   "&:active": {
                       backgroundColor: "#001111",
                   },
                   "&:focus": {
                       backgroundColor: "#003334",
                   },
               }}
           >
               Request OTP
           </Button>
       </div>
   );
};


export default PhoneNumberInput;
