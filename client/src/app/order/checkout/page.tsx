'use client'
import { RootState } from '@/redux/store'
import { OrderItemtype, Producttype } from '@/types/types'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IoIosArrowBack } from "react-icons/io";
import CheckoutOrderItem from './components/CheckoutOrderItem'
import { useRouter } from 'next/navigation'
import { setCOD, setCouponCode } from '@/redux/Features/order/orderSlice'
import AddProductForm from '@/app/admin/addProduct/components/AddProductForm'
import Product from '@/app/admin/inventory/components/Product'
import axios from "axios";
import toast from "react-hot-toast";
import { useQuery } from 'react-query'
import { CouponType } from "@/types/types";
import { set } from 'date-fns'

// Define the main Checkout Page component
const Page = () => {
  // Retrieve order items from Redux store
  const { order } = useSelector<RootState, { order: OrderItemtype[] }>((state: any) => state.order)
  // Retrieve user authentication state from Redux store
  const { user } = useSelector((state: any) => state.auth)

  // Calculate initial subtotal based on order items
  const [subTotal, setsubTotal] = React.useState(calculateSubTotal(order))
  // Calculate delivery charge based on subtotal threshold
  let deliveryCharge = subTotal >= 600 ? 0 : 80;
  // Calculate total GST
  let totalGST = calcGST(order); 
  // Get router instance for navigation
  const router = useRouter()
  // Get Redux dispatch function
  const dispatch = useDispatch()
  // State for Cash on Delivery selection (defaulting to online payment)
  const [cod, setCod] = React.useState(false);
  // State to hold the coupon code input text
  const [couponText, setCouponText] = React.useState('')
  // State to hold the calculated price reduction from the coupon
  const [couponprice, setCouponPrice] = React.useState(0) // Represents the discounted subtotal, initialized to 0 discount
  // State for the final total amount, initialized with subtotal + delivery
  const [total, setTotal] = React.useState(subTotal + deliveryCharge)

  // Effect hook to redirect unauthenticated users to the homepage
  React.useEffect(() => {
    if (!user) {
      router.push('/')
    }
  }, [user, router]) // Rerun if user or router changes

  // Effect hook to redirect users to the cart page if the order becomes empty
  React.useEffect(() => {
    if (order.length === 0) {
      router.push('/cart')
    }
  }, [order, router]) // Rerun if order or router changes

  // Handler function to proceed to the shipping page
  const handleProceed = () => {
    // Dispatch COD preference to Redux store
    dispatch(setCOD(cod))
    // Dispatch the calculated coupon discount amount (or 0 if no coupon applied) to Redux
    dispatch(setCouponCode(couponprice ? couponprice + deliveryCharge : 0)) // Sends discounted total or 0
    // Navigate to the shipping page
    router.push('/order/shipping')
  }

  // React Query hook to fetch coupon details when couponText is entered
  const {
    data: coupondetails, // Fetched coupon data
  } = useQuery<CouponType>(
    ["coupondetails", couponText], // Query key includes couponText to refetch when it changes
    async () => {
      // Prevent fetching if user is not logged in
      if (!user) return
      // Fetch coupon details from the API using the entered coupon text
      let res = await axios.get(`/api/offers/${couponText}`);
      return res.data; // Return the fetched data
    }, {
    enabled: !!user && !!couponText, // Only run the query if user is logged in and couponText is not empty
    refetchOnMount: false, // Don't refetch automatically on component mount
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    cacheTime: 10 * 60 * 1000, // Keep data in cache for 10 minutes
  }
  );

  // Handler function to apply the fetched coupon
  const handleCoupon = () => {
    // Check if coupon details were successfully fetched
    if (coupondetails) {

      let applicableSubtotal = 0;
      let hasApplicableProducts = false;

      order.forEach(orderItem => {
        const applicableProduct = coupondetails.applicableProducts.find(product => product.productID === orderItem.productId);

        if (applicableProduct) {
          hasApplicableProducts = true;
          applicableSubtotal += orderItem.sellingPrice * orderItem.cartQuantity;
        }
      });
      // Proceed only if there are applicable products in the cart
      if (total < coupondetails.setBudget)

        if (hasApplicableProducts && applicableSubtotal <= coupondetails.setBudget) {
          if (coupondetails.couponStatus) {
            let discount = 0;

            if (coupondetails.discountData.moneyOff) {
              discount = coupondetails.discountData.discount;
            } else {
              discount = applicableSubtotal * (coupondetails.discountData.discount / 100);
            }

            const newCouponPrice = subTotal - discount;
            setCouponPrice(newCouponPrice > 0 ? newCouponPrice : 0);
            setTotal(newCouponPrice + deliveryCharge);
            setsubTotal(newCouponPrice)
            toast.success('Coupon Applied Successfully');
          } else {
            toast.error('Coupon Expired');
          }
        } else {
          toast.error('Not Applicable on this Products');
        }
    } else {
      toast.error('Invalid Coupon Code');
    }
  };


  return (
    <>
      {/* Only render the checkout content if user is logged in and order has items */}
      {user && order.length > 0 && (
        <div className='mt-[4px] h-[calc(100vh_-_174px)] overflow-auto '>
          {/* Checkout Header */}
          <div className='relative flex flex-col items-center'>
            <div className='text-center text-primary text-[25px] font-semibold tracking-[0.25px] uppercase'>CHECKOUT</div>
            <div className='text-18px text-center tracking-[0.9px] capitalize text-primary'>({order.length} Items)</div>
            {/* Back button */}
            <div className='absolute top-0 left-1 p-1 m-1 cursor-pointer' onClick={() => router.back()} ><IoIosArrowBack size={25} /></div>
          </div>

          {/* Order Items List */}
          <div className='gap-2 mx-auto mb-6 overflow-hidden sm:w-[55%] sm:mr-auto'>
            {/* Map through order items and render CheckoutOrderItem component for each */}
            {order && order.length > 0 && order.map((orderItem, index: number) => (
              <CheckoutOrderItem OrderItem={orderItem} key={index} />
            ))}
          </div>

          {/* Horizontal Line (Mobile only) */}
          <hr className=' sm:hidden border-[1px] border-[#BCB2B2] ' />

          {/* Price Details and Actions Section */}
          <div className=' flex justify-center'>
            <div className='mt-[6%] top-[50%] right-0  w-full max-w-[90%] md:max-w-[70%] lg:max-w-[50%]  p-1'>
              <hr className='border-[1px] border-[#BCB2B2] mt-4 ' />
              {/* Price Details Display */}
              <div className='ml-2 text-primary text-[26px] font-semibold tracking-[1.3px] capitalize'>Price Details:</div>
              <div className='ml-2 mr-2 flex flex-col font-["Work_Sans"] text-[25px]'>
                {/* Subtotal Display */}
                <div className='flex justify-between '>
                  <p className='font-["Work_Sans"]'>Subtotal:</p>
                  <p className='font-["Work_Sans"]'>₹ {(subTotal).toFixed(2)}</p>
                </div>
                {/* GST Display (Commented out specific rates) */}
                {/* ... GST lines ... */}
                {/* Delivery Charges Display */}
                <div className='  flex justify-between'>
                  <p className='font-["Work_Sans"] '>Delivery Charges:</p>
                  <p className='font-["Work_Sans"]'>₹ {deliveryCharge.toFixed(2)}</p>
                </div>
                {/* Total Amount Display */}
                <div className=' flex justify-between    '>
                  <p className='font-["Work_Sans"] text-[27px] font-bold'>Total Amount:</p>
                  <p className='font-["Work_Sans"]'>₹ {total.toFixed(2)}</p>
                </div>
              </div>

              {/* Horizontal Line */}
              <hr className='border-[1px] border-[#BCB2B2] mt-4 ' />

              {/* Payment Mode Selection */}
              <div className='flex flex-col mx-2 mt-2'>
                <div className='ml-2 text-primary text-[26px] font-semibold tracking-[1.3px] capitalize'>Payment Mode:</div>
                <div className='flex justify-between mx-1 mt-1'>
                  <div className='flex items-center '>
                    {/* Online Payment Radio Button (Default selected) */}
                    <input
                      className='mr-2 accent-primary w-[48px] h-[18px]'
                      id='online'
                      type="radio"
                      name="cod" // Ensures only one radio button in this group can be selected
                      checked={cod === false} // Checked if 'cod' state is false
                      onChange={() => setCod(false)} // Update state when selected
                    />
                    <label className='text-[22px] text-primary font-["Work_Sans"] ' htmlFor='online'>Online</label>
                  </div>
                  {/* COD Radio Button (Currently commented out) */}
                  {/* ... COD input and label ... */}
                </div>
              </div>

              {/* Apply Coupon Section */}
              <div className='flex items-center gap-1 mt-6 my-4 mx-2 mb-[100px] '>
                <div className='text-primary  font-semibold text-[20px] tracking-[1.1px]  w-full capitalize'>Apply Coupon:</div>
                <div className='w-full text-start'>
                  {/* Input field for coupon code */}
                  <input value={couponText} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setCouponText(event.target.value)} type="text" className='border-[#484A49] border-[1px]  text-[#B3B3B3] font-semibold w-full tracking-[1.2px] px-2 max-w-full h-[40px] rounded-[12px]' />
                </div>
                {/* Apply Coupon Button */}
                <div className='flex flex-col mx-1 mt-1 flex items-center justify-center  mb-1'>
                  <button className=' bg-gray-600 text-[#F9FFF0] text-[20px] font-semibold px-2 py-2 rounded-[10px] font-["Work_Sans"]' onClick={handleCoupon}>Apply</button>
                </div>
              </div>

              {/* Proceed Button */}
              <div className='flex flex-col mx-2 mt-2 flex items-center justify-center  mb-2'>
                <button className='bg-primary text-[#F9FFF0] text-[20px] font-semibold px-5 py-3 rounded-[10px] font-["Work_Sans"]' onClick={handleProceed}>Proceed</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

// Helper function to calculate the subtotal of the order
const calculateSubTotal = (order: OrderItemtype[]) => {
  let sum = 0
  // Iterate over each item and add its price * quantity to the sum
  order.forEach(o => {
    sum += (Number(o.sellingPrice)) * o.cartQuantity
  })
  // Return the sum formatted to two decimal places
  return Number(sum.toFixed(2))
}

// Helper functions to calculate GST for specific rates
const calctwelvegst = (order: OrderItemtype[]) => {
  let taxes = 0
  order.forEach(o => {
    if (Number(o.gst) == 12) {
      // Calculate tax amount for items with 12% GST
      let t = o.sellingPrice - (o.sellingPrice / (1 + (0.01 * o.gst)))
      t = (t * o.cartQuantity)
      taxes += t
    }
  })
  return Number(taxes.toFixed(2))
}

const calcfivegst = (order: OrderItemtype[]) => {
  let taxes = 0
  order.forEach(o => {
    if (Number(o.gst) == 5) {
      // Calculate tax amount for items with 5% GST
      let t = o.sellingPrice - (o.sellingPrice / (1 + (0.01 * o.gst)))
      t = (t * o.cartQuantity)
      taxes += t
    }
  })
  return Math.round(taxes) // Rounds to nearest integer
}
const calceighteengst = (order: OrderItemtype[]) => {
  let taxes = 0
  order.forEach(o => {
    if (Number(o.gst) == 18) {
      // Calculate tax amount for items with 18% GST
      let t = o.sellingPrice - (o.sellingPrice / (1 + (0.01 * o.gst)))
      t = (t * o.cartQuantity)
      taxes += t
    }
  })
  return Math.round(taxes) // Rounds to nearest integer
}

// Helper function to calculate the total GST included in the selling prices
const calcGST = (order: OrderItemtype[]) => {
  let gst = 0;
  order.forEach(o => {
    // Calculate the GST portion included in the selling price for each item
    let prodGst = o.sellingPrice - ((o.sellingPrice * 100) / (o.gst + 100));
    // Accumulate the total GST amount
    gst += (prodGst * o.cartQuantity);
  });

  return gst;
}

export default Page