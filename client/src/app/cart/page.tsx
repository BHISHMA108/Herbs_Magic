'use client'
import { OrderItemtype } from '@/types/types'
import { LinearProgress } from '@mui/material'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import { useQuery } from 'react-query'
import { useDispatch, useSelector } from 'react-redux'
import Link from 'next/link'
import { RootState } from '@/redux/store'
import OrderItem from './components/OrderItem'
import { initializeOrder } from '@/redux/Features/order/orderSlice'
import CartTotal from './components/CartTotal'
import BestSellers from '../(site)/components/BestSellers'
import Head from 'next/head'

const Page = () => {

  // Retrieve user authentication status from Redux store
  const { user } = useSelector((state: any) => state.auth);
  // Get the Next.js router instance for navigation
  const router = useRouter()
  // Retrieve cart loading status from Redux store (appears unused currently, but kept for potential future use)
  const { isLoading: cartLoading } = useSelector((state: any) => state.cart)
  // Get the Redux dispatch function to send actions to the store
  const dispatch = useDispatch()
  // Retrieve the current order items from the Redux order slice
  const { order } = useSelector<RootState, { order: OrderItemtype[] }>(
    (state: any) => state.order
  )

  const [finalToken, setFinalToken] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const Token = localStorage.getItem("user");
      setFinalToken(Token);
    }
  }, []);


  // useQuery hook to fetch cart data from the API
  const {
    data: cart, // The fetched cart data
    isLoading, // Boolean indicating if the query is initially loading
    refetch, // Function to manually refetch the query
    isFetching, // Boolean indicating if the query is fetching (including background refetches)
  } = useQuery(
    ['cart'], // Unique key for this query
    // Async function to perform the API request
    async () => {
      // Make a GET request to the cart API endpoint
      let res = await axios.get('api/cart/', {
        headers: {
          // Include user's bearer token for authorization
          Authorization: `Bearer ${finalToken}`,
        },
      })
      // Return the 'cart' property from the response data
      return res.data.cart
    },
    {
      // Configuration options for the query
      refetchOnMount: true, // Refetch data every time the component mounts
    }
  )

  // useEffect hook to handle redirection if the user is not authenticated
  React.useEffect(() => {
    // Check if the user object is null or undefined
    if (!user) {
      // If no user, redirect to the homepage
      router.push('/')
    }
    // Dependencies for this effect: run when 'user' or 'router' changes
  }, [user, router])


  // useEffect hook to initialize the Redux order state once cart data is fetched
  React.useEffect(() => {
    // Check if the cart data has been successfully fetched
    if (cart) {
      // Dispatch the 'initializeOrder' action with the fetched cart data
      dispatch(initializeOrder(cart))
    }
    // Dependencies for this effect: run when 'cart' data or 'dispatch' function changes
  }, [cart, dispatch])

  return (
  <>
    <Head>
      <link rel="canonical" href="https://theherbsmagic.com/cart" />
    </Head>

    <div className="max-w-screen-xl mx-auto bg-white min-h-screen">
      {/* Loading Progress */}
      <div className="fixed top-[70px] left-0 right-0 w-full h-[4px] z-10">
        {(isLoading || isFetching) && (
          <LinearProgress
            sx={{
              backgroundColor: '#EAEEB9',
              '& .MuiLinearProgress-bar': {
                backgroundColor: '#24423A',
              },
            }}
          />
        )}
      </div>

      {/* Main Content */}
      <div className="py-0 md:py-8 px-4">
        <div className="flex">
          <h1 className="text-2xl font-semibold mb-6">Cart</h1>
          <span className="mt-[6px] ml-2 text-gray-500">({order.length} Items)</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-start gap-6">
          {/* Left Column - Cart Items */}
          <div className="w-full md:w-2/3">
            {isLoading && (
              <div className="text-lg font-medium p-4 text-primary">
                Hold on! Your cart will be here soon...
              </div>
            )}

            {cart && cart.length === 0 ? (
              <div className="p-6 text-center border rounded-lg shadow-sm bg-white">
                <p className="text-xl font-medium mb-4">Your cart is empty!</p>
                <Link
                  href="/"
                  className="bg-primary text-white py-2 px-6 rounded-lg inline-block hover:bg-opacity-90 transition"
                >
                  Shop Now
                </Link>
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                <div className="divide-y divide-gray-200">
                  {order &&
                    order.map((orderItem: OrderItemtype, index: number) => (
                      <OrderItem
                        key={index}
                        OrderItem={orderItem}
                        refetch={refetch}
                        isFetching={isFetching}
                      />
                    ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Price Details */}
          <div className="w-full md:w-1/3 md:sticky md:top-20 mb-8 md:mb-20">
            {order && order.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
                <CartTotal order={order} />
              </div>
            )}
          </div>
        </div>

        <div className="mb-20 px-4 md:px-0">
          <div className="w-full">
            <BestSellers />
          </div>
        </div>
      </div>
    </div>
  </>
)
}

export default Page
