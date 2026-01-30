'use client'
import { MRPConverter } from '@/actions/MRPConverter'
import { initialState } from '@/redux/Features/order/orderSlice'
import { RootState } from '@/redux/store'
import { Addresstype, CouponType, OrderItemtype, Ordertype } from '@/types/types'
import axios from 'axios'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import Script from 'next/script'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { IoIosArrowBack } from 'react-icons/io'
import { useSelector } from 'react-redux'
import { useQuery } from 'react-query'
import { useForm } from 'react-hook-form';
import { LinearProgress, TextField } from '@mui/material'
import { BsCheckCircleFill } from 'react-icons/bs'
import * as fbq from "@/utils/fbTracker"; // Import fbTrackerclient\src\utils\fbTracker.ts

interface Coupon {
   couponText?: string
}

type productcarttype = {
   productId: string
   cartQuantity: number
}

const calculateSubTotal = (order: OrderItemtype[]) => {
   let sum = 0
   order.forEach(o => {
      let prodUnitPrice = (o.sellingPrice * 100) / (o.gst + 100);
      sum += prodUnitPrice * o.cartQuantity;
   })
   return sum
}

const calcGST = (order: OrderItemtype[]) => {
   let gst = 0;
   order.forEach(o => {
      let prodGst = o.sellingPrice - ((o.sellingPrice * 100) / (o.gst + 100));
      gst += prodGst * o.cartQuantity;
   });

   return gst;
}

const calcProdTotalMRP = (order: OrderItemtype[]) => {
   let total = 0;
   order.forEach(o => {
      total += o.mrpPrice * o.cartQuantity;
   })
   return total;
}

const calcProdTotal = (order: OrderItemtype[]) => {
   let total = 0;
   order.forEach(o => {
      total += o.sellingPrice * o.cartQuantity;
   })

   return total;
}

const Page = () => {
   const router = useRouter()               

   const [couponprice, setCouponPrice] = React.useState(0); // Final payable (after discount)

   const { order, COD, address } = useSelector<RootState, initialState>(
      (state) => state.order                     // Grab cart & checkout info from Redux
   );

   const [couponApplied, setApplied] = useState<boolean>(false); // Prevent double usage

   const [subTotalC, setsubTotal] = React.useState(
      calculateSubTotal(order)                  
   );

   const { user } = useSelector((state: any) => state.auth) // Logged‑in user (auth token)

   const [phoneNumber, setPhoneNumber] = useState<string>();   // For SMS / Razorpay prefill

   const [email, setEmail] = useState<string | null>(null);

   React.useEffect(() => {
      if (typeof window !== 'undefined') {
         const userDataString = localStorage.getItem("userData");
         const userData = userDataString ? JSON.parse(userDataString) : null;
         setEmail(userData?.email || null);
      }
   }, []);


   // ------------------ CART‑LEVEL TOTALS ---------------------------------------
   let prodTotal = calcProdTotal(order);       // Selling‑price total (no GST)
   let subTotal = calculateSubTotal(order);   // Subtotal mirror (used elsewhere)
   let mrpTotal = calcProdTotalMRP(order);    // MRP total (original price)
   const totalGST = calcGST(order);             // Combined GST of all items

   // Delivery free if (subtotal + GST) ≥ ₹600
   let deliveryCharge = (subTotal + totalGST) >= 600 ? 0 : 80;

   const {
      register,
      handleSubmit,
      reset,
      control,
      formState: { errors },
   } = useForm<Coupon>({
      defaultValues: { couponText: '' },        
   });

   let coupondetails: CouponType;               // Will hold API coupon payload
   const [couponCodeText, setCouponCodeText] = React.useState<string | undefined>();

   React.useEffect(() => {
      if (!user) router.push('/')                // Force login if unauthenticated
   }, [user, router])

   React.useEffect(() => {
      if (order.length === 0) router.push('/cart') // Cart must not be empty
   }, [order, router])

   const sendMail = async (order: any) => {      // Triggers confirmation email
      const response = await axios.post('/api/placeOrder/sendMail', {
         order,
         user: email,
      });
      if (response.status == 200) console.log(response.data.message);
   }

   // Checkout button handler
   const handle = () => {
      // Map cart to {productId, cartQuantity} for backend schema
      const newCart: productcarttype[] = order.map(order => ({
         productId: order["productId"],
         cartQuantity: order.cartQuantity
      }))
      setPhoneNumber(address?.Phone);            // Store phone for Razorpay prefill
      createOrder(address, newCart, COD, user, couponCodeText) // Pass coupon code
   }

   // ------------------ COUPON VALIDATION ---------------------------------------
   const handleCoupon = async (data: Coupon) => {
      if (couponApplied) {                       // Block duplicate clicks
         toast("Coupon Already Applied!");
         return;
      }

      let res = await axios.get(`/api/offers/${data.couponText}`); // Fetch coupon
      coupondetails = res.data;

      if (coupondetails) {
         let applicableSubtotal = 0;
         let hasApplicableProducts = false;

         // Check which cart items the coupon is allowed on
         order.forEach(orderItem => {
            const applicableProduct = coupondetails.applicableProducts
               .find(product => product.productID === orderItem.productId);

            if (applicableProduct) {
               hasApplicableProducts = true;
               applicableSubtotal += orderItem.sellingPrice * orderItem.cartQuantity;
            }
         });

         // Validate min spend
         if (applicableSubtotal > coupondetails.setBudget)
            toast.error('Valid on orders above ₹' + coupondetails.setBudget);
         else if (hasApplicableProducts && applicableSubtotal <= coupondetails.setBudget) {
            if (coupondetails.couponStatus) {    
               let discount = 0;

               if (coupondetails.discountData.moneyOff)
                  discount = coupondetails.discountData.discount;
               else
                  discount = applicableSubtotal * (coupondetails.discountData.discount / 100);

               const newCouponPrice = prodTotal - discount; // Net total
               setCouponPrice(newCouponPrice + deliveryCharge); // Include shipping
               setApplied(true);
               setCouponCodeText(data.couponText);
               toast.success('Coupon Applied Successfully');
            } else {
               toast.error('Coupon Expired');
            }
         } else {
            toast.error('Not Applicable on these Products');
         }
      } else {
         toast.error('Invalid Coupon Code');
      }
   };

   // ------------------ ORDER CREATION ------------------------------------------
   const createOrder = (
      address: Addresstype | null,
      cart: productcarttype[],
      cod: boolean,
      token: string,
      couponText?: string
   ) => {
      if (!address) {                            // Hard stop if no address
         toast("Please add address");
         return;
      }

      const bd = {                               // Backend schema
         address,
         cart,
         COD: cod,
         coupon: couponprice,
         couponText
      };

      fetch("/api/orders", {
         method: "POST",
         headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
         },
         body: JSON.stringify(bd),
      })
         .then((response) => response.json())
         .then((data) => {
            if (data.type == "error") {
               toast.error(data.message)
            } else {
               if (bd.COD) {                        // Cash on Delivery flow
                  sendMail(order);
                  toast.success('Order Placed successfully');
                  router.push("/order/orderPlaced");
               } else {                             // Online payment flow
                  if (!data.order || !data.orderId) {
                     toast.error("Invalid payment data received");
                     return;
                  }
                  handlePayment(data.order, data.orderId, token, data.createdSale);
               }
            }
         })
         .catch((error) => {
            toast.error(error.message || "An error occurred");
            console.log("error", error)
         });
   };

   // ------------------ RAZORPAY INTEGRATION ------------------------------------
   const handlePayment = (order: any, orderId: any, token: any, sale: any) => {

      // Retrieve optional phone from localStorage (fallback)
      let userData = null;
      if (typeof window !== 'undefined') {
         const userDataString = localStorage.getItem("userData");
         userData = userDataString ? JSON.parse(userDataString) : null;
      }


      if (!order || !order.amount_due) {        
         toast.error("Invalid order data received");
         console.error("Invalid order data:", order);
         return;
      }

      // Razorpay options object
      var options = {
         key: process.env.RAZORPAY_KEY,
         amount: order.amount_due,
         currency: "INR",
         name: "Herbs Magic",
         description: "Order Payment",
         image: "https://www.theherbsmagic.com/_next/image?url=%2Fimages%2Flogo-new.png&w=1920&q=100",
         order_id: order.id,
         prefill: {                               // Auto‑fill contact
            "contact": address?.Phone
         },
         handler: function (response: any) {      // Callback after successful pay
            let bdy = {
               resp: response,
               orderId,
               sale,
               couponText: couponCodeText
            };
            fetch("/api/verify", {
               method: "POST",
               headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
               },
               body: JSON.stringify(bdy),
            })
               .then((response) => response.json())
               .then((data) => {
                  sendMail(order);                   // Email confirmation
                  toast.success('Order Placed successfully');
                  router.push("/order/orderPlaced");

                  if (typeof window !== "undefined" && window.fbq) {
                     window.fbq("track", "Purchase", {
                        orderId,
                        value: couponprice,
                     });
                  }
                  if (typeof window !== 'undefined' && window.gtag) {
                     window.gtag('event', 'Purchase', {
                        items: [{ orderId, value: couponprice }],
                     });
                  }
               })
               .catch((error) => {
                  toast.error(error.message || "Payment verification failed");
                  console.error(error);
               });
         },
         modal: {
            ondismiss: function () {               // User closed Razorpay popup
               toast.error("Payment Cancelled!");
            }
         },
         notes: { address: "Razorpay Corporate Office" },
         theme: { color: "#3399cc" },
      };

      // Initialize Razorpay widget
      var rzp1 = new (window as any).Razorpay(options);

      // Payment‑failure listener
      rzp1.on("payment.failed", function (response: any) {
         const errorMessage = `Payment Failed: ${response.error.description}`;
         toast.error(errorMessage);
      });
      rzp1.open();                               // Open payment modal
   };


   return (
      <>
         {user && order.length > 0 && (
            <div className='max-w-screen-xl mx-auto bg-white'>
               <Script id='razorpay-checkout-js' src='https://checkout.razorpay.com/v1/checkout.js' />

               {/* Loading Progress */}
               <div className='fixed top-[70px] left-0 right-0 w-full h-[4px] z-10'>
                  {/* Add loading state if needed */}
               </div>

               {/* Main Content Container - Flexbox for left and right content */}
               <div className='flex flex-col md:flex-row'>
                  {/* Back Button - Moved outside columns to align both sides */}
                  <div className='w-full px-4 mb-6'>
                     <div className='cursor-pointer' onClick={() => router.back()}>
                        <IoIosArrowBack size={24} className="text-gray-600" />
                     </div>
                  </div>
               </div>

               {/* Progress Indicator - Centered at the top */}
               <div className='w-full flex justify-center mb-8 mt-6'>
                  <div className='w-[85%] md:w-[60%] relative'>
                     {/* Step indicators */}
                     <div>
                        <div className='flex items-center justify-between w-full'>
                           <div className='flex flex-col items-center'>
                              <div className='w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-medium'>1</div>
                           </div>
                           <div className="flex-1 border-t-2 border-dashed border-gray-400 mx-2"></div>
                           <div className='flex flex-col items-center'>
                              <div className='w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-medium'>2</div>
                           </div>
                           <div className="flex-1 border-t-2 border-dashed border-gray-400 mx-2"></div>
                           <div className='flex flex-col items-center pr-2'>
                              <div className='w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-medium'>3</div>
                           </div>
                        </div>
                        <div className='flex justify-between w-full mt-2'>
                           <span className='text-xs mt-1 text-center'>Cart</span>
                           <span className='text-xs mt-1 ml-4 text-center'>Add Address</span>
                           <span className='text-xs mt-1 text-center font-bold'>Payment</span>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Main Content Container - Flexbox for left and right content */}
               <div className='flex flex-col-reverse md:flex-row'>
                  {/* Main Content - Left Side (Order Summary) */}
                  <div className='w-full md:w-2/3 p-4 mb-16'>
                     <div className='bg-white border border-gray-200 rounded-3xl overflow-hidden mb-6'>
                        {/* Section Header */}
                        <div className='bg-primary text-[24px] text-white py-6 px-10 font-semibold hidden md:block'>
                           Order Summary
                        </div>

                        {/* Products List */}
                        <div className='p-4 space-y-4'>
                           {order.map((item, index) => (
                              <div key={index} className='flex items-center space-x-3 pb-3 border-b'>
                                 <div className='h-20 w-20 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden'>
                                    <Image
                                       src={item.image.imageData || '/images/sample-product-image.png'}
                                       width={80}
                                       height={80}
                                       alt="Product"
                                       className='object-cover'
                                    />
                                 </div>
                                 <div className='flex-1'>
                                    <p className='text-sm font-medium line-clamp-2'>{item.productName}</p>
                                    <div className='flex items-center mt-1'>
                                       <span className='text-xs text-gray-500'>Qty: {item.cartQuantity}</span>
                                       <span className='mx-2 text-gray-300'>|</span>
                                       {item.mrpPrice === item.sellingPrice ? (
                                          <span className='text-sm font-semibold'>₹{item.sellingPrice.toFixed(2)}</span>
                                       ) : (
                                          <div className='flex items-center space-x-2'>
                                             <span className='text-sm line-through text-gray-500'>₹{item.mrpPrice.toFixed(2)}</span>
                                             <span className='text-sm font-semibold'>₹{item.sellingPrice.toFixed(2)}</span>
                                          </div>
                                       )}
                                    </div>
                                 </div>
                              </div>
                           ))}
                        </div>

                  {/* Address */}
                  <div className='my-3'>
                     <div className='ml-2 text-primary text-[26px] font-semibold tracking-[1.3px] capitalize'>Address :</div>
                     <div className='flex gap-2 justify-between p-2 bg-[#EDF7FF] rounded-[20px] border' >
                        <p className='w-full'>
                           {address?.Name}  {address?.Pincode} <br />
                           {address?.Phone} <br />
                           {address?.Address},
                           {address?.Locality},
                           {/* {address?.City} , {address?.State} */}
                        </p>
                     </div>
                  </div>
                        {/* Price Details */}
                        <div className='p-4 '>
                           <h3 className='font-semibold text-lg mb-3'>Price Details</h3>
                           <div className='space-y-2'>
                              <div className='flex justify-between py-1'>
                                 <span className='text-gray-600'>Price ({order.length} items)</span>
                                 <span>₹{mrpTotal.toFixed(2)}</span>
                              </div>
                              <div className='flex justify-between py-1'>
                                 <span className='text-gray-600'>Discount</span>
                                 <span className='text-green-600'>-₹{(mrpTotal - prodTotal).toFixed(2)}</span>
                              </div>
                              <div className='flex justify-between py-1'>
                                 <span className='text-gray-600'>Coupon Discount</span>
                                 <span className='text-green-600'>-₹{couponprice > 0 ? (prodTotal + deliveryCharge - couponprice).toFixed(2) : "0.00"}</span>
                              </div>
                              <div className='flex justify-between py-1'>
                                 <span className='text-gray-600'>Delivery Charge</span>
                                 <span className={deliveryCharge === 0 ? 'text-green-600' : ''}>
                                    {deliveryCharge === 0 ? 'Free' : `₹${deliveryCharge.toFixed(2)}`}
                                 </span>
                              </div>
                              <div className='flex justify-between py-2 font-semibold text-lg mt-2 border-t'>
                                 <span>Total Amount</span>
                                 <span>₹{couponprice > 0 ? couponprice.toFixed(2) : (prodTotal + deliveryCharge).toFixed(2)}</span>
                              </div>
                           </div>
                        </div>

                     </div>
                  </div>

                  {/* Right Side - Address and Coupon */}
                  <div className='w-full md:w-1/3 p-4 mb-12 md:mb-0'>
                     {/* Delivery Address */}
                     <div className='bg-white border rounded-lg p-4 shadow-sm mb-6'>
                        <h2 className='font-semibold text-lg mb-4'>Delivery Address</h2>
                        <div className='bg-white p-4 rounded-lg'>
                           <div className='flex items-center mb-2'>
                              <BsCheckCircleFill className='text-primary text-xl mr-2' />
                              <h3 className='font-semibold capitalize'>
                                 {address?.AddrType === 'Home' ? 'Home Address' : 'Work Address'}
                              </h3>
                           </div>
                           <p className='text-gray-700'>
                              {address?.Name}, {address?.Phone}<br />
                              {address?.Address},
                              {address?.Locality && ` ${address?.Locality},`}
                              {address?.City}, {address?.State}, {address?.Pincode}
                           </p>
                        </div>
                     </div>

                     {/* Apply Coupon */}
                     <div className='bg-white border rounded-lg p-4 shadow-sm'>
                        <h2 className='font-semibold text-lg mb-4'>Apply Coupon</h2>
                        <form onSubmit={handleSubmit(handleCoupon)}>
                           <div className='flex flex-col space-y-3'>
                              <TextField
                                 placeholder='Enter a Coupon Code'
                                 fullWidth
                                 label='Coupon Code'
                                 variant='outlined'
                                 {...register('couponText')}
                                 error={!!errors.couponText}
                                 helperText={errors.couponText?.message}
                              />
                              <button
                                 type='submit'
                                 className='bg-primary text-white py-3 rounded-lg font-semibold'
                              >
                                 Apply Coupon
                              </button>

                              {couponApplied && (
                                 <div className='flex items-center text-green-600 mt-2'>
                                    <BsCheckCircleFill className='mr-2' />
                                    <span>Coupon applied successfully!</span>
                                 </div>
                              )}
                           </div>
                        </form>
                     </div>

                     {/* Desktop Payment Button */}
                     <button
                        className='hidden md:block w-full mt-6 py-3 px-4 rounded-lg text-white font-medium bg-primary'
                        onClick={handle}
                     >
                        Make Payment
                     </button>
                  </div>
               </div>

               {/* Mobile Bottom Section (Fixed Layout) */}
               <div className='md:hidden fixed bottom-0 left-0 right-0 bg-white p-4 shadow-lg border-t flex items-center justify-between z-50'>
                  <div>
                     <p className='text-lg font-semibold'>₹{couponprice > 0 ? couponprice.toFixed(2) : (prodTotal + deliveryCharge).toFixed(2)}</p>
                     <p className='text-sm text-green-600'>Saving ₹{((mrpTotal - prodTotal) + (couponprice > 0 ? (prodTotal + deliveryCharge - couponprice) : 0)).toFixed(2)}</p>
                  </div>
                  <button
                     className='py-3 px-6 rounded-lg text-white font-medium bg-primary'
                     onClick={handle}
                  >
                     Make Payment
                  </button>
               </div>
            </div>
         )}
      </>
   )
}

export default Page
