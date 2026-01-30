'use client';
import { removeFromCart } from '@/redux/Features/cart/cartSlice';
import { decreaseQty, increaseQty } from '@/redux/Features/order/orderSlice';
import { AppDispatch } from '@/redux/store';
import { OrderItemtype } from '@/types/types';
import Image from 'next/image';
import React from 'react';
import toast from 'react-hot-toast'; // For displaying notifications
import { FaPlus, FaMinus } from 'react-icons/fa'; // Icons for quantity buttons
import { MdDeleteOutline } from 'react-icons/md'; // Icon for delete button
import { useDispatch, useSelector } from 'react-redux'; // Redux hooks
import { sendGAEvent } from '@next/third-parties/google'; // Google Analytics event tracking
import * as fbq from '../../../utils/fbTracker'; // Facebook Pixel event tracking

// Define the props interface for the OrderItem component
interface OrderItemProps {
  OrderItem: OrderItemtype; // The data for the specific order item
  refetch: () => void; // Function to refetch cart data (passed from parent)
  isFetching: boolean; // Boolean indicating if the parent query is fetching
}

// Define the OrderItem functional component
const OrderItem: React.FC<OrderItemProps> = ({
  OrderItem, // Destructure props
  refetch,
  isFetching,
}) => {
  // Get the Redux dispatch function with specific typing for async actions
  const dispatch = useDispatch<AppDispatch>();
  // Get the loading state from the Redux cart slice
  const { isLoading } = useSelector((state: any) => state.cart);

  // Handler function to decrease the quantity of the item
  const handleDecreaseQty = () => {
    // Prevent quantity from going below 1
    if (OrderItem.cartQuantity === 1) {
      toast('Quantity cannot be made 0');
      return; 
    }
    // Dispatch the decreaseQty action with the item's unique ID
    dispatch(decreaseQty(OrderItem._id));
    // Send tracking events for analytics
    sendGAEvent('event', 'cart_remove', { value: OrderItem.productId });
    fbq.event('cart_remove', { value: OrderItem.productId });
  };

  // Handler function to increase the quantity of the item
  const handleIncreaseQty = () => {
    // Dispatch the increaseQty action with the item's unique ID
    dispatch(increaseQty(OrderItem._id));
    // Send tracking events for analytics
    sendGAEvent('event', 'cart_add', { value: OrderItem.productId });
    fbq.event('cart_add', { value: OrderItem.productId });
  };

  // Handler function to remove the item completely from the cart
  const handleRemoveFromCart = async () => {
    try {
      // Dispatch the removeFromCart action with the product ID
      dispatch(removeFromCart({ productID: OrderItem.productId }));
      // Show a success notification
      toast.success('Removed from cart');
      // Send tracking events for analytics
      sendGAEvent('event', 'cart_remove', { value: OrderItem.productId });
      fbq.event('cart_remove', { value: OrderItem.productId });
      // Call the refetch function passed from the parent to update the cart data
      refetch();
    } catch (error) {
      toast.error('Failed to remove item from cart');
      console.error(error);
    }
  };

  // Function to calculate the discount percentage
  const calculateDiscount = () => {
    const originalPrice = OrderItem.sellingPrice * 1.25;
    return Math.round(
      ((originalPrice - OrderItem.sellingPrice) / originalPrice) * 100
    );
  };

  return (
    <div className="p-2 md:p-4 bg-white">
      <div className="flex flex-row items-center">
        {/* Product Image */}
        <div className="flex-shrink-0 mr-2 sm:mr-4">
          <div className="h-16 w-16 sm:h-20 sm:w-20 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
            <Image
              src={OrderItem.image.imageData ? `${OrderItem.image.imageData}` : '/images/sample-product-image.png'}
              alt={OrderItem.productName}
              width={64}
              height={64}
              className='object-cover'
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-1 ">
          <h2 className="font-semibold text-gray-800 text-[14px] mb-1">
            {/* Display only the part of the name before '|' */}
            {OrderItem.productName.split('|')[0].trim()}
          </h2>
          <p className="text-sm text-gray-500 mb-2">{'Hair Care'}</p>
          <div className="flex items-center mb-2 line-clamp-1">
            <span className="font-bold text-gray-800 mr-2">₹{OrderItem.sellingPrice}</span>
            {/* Calculate and display original price */}
            <span className="line-through text-gray-500 mr-2 text-[12px] hidden md:block">₹{OrderItem.sellingPrice * 1.25}</span>
            {/* Calculate and display discount percentage, fallback to '20' if calculation fails */}
            <span className="text-[red] text-[12px]">Saves {calculateDiscount() || '20'}%</span>
          </div>
        </div>

        {/* Quantity and Actions - Always horizontal */}
        <div className="flex flex-shrink-0 items-center space-x-4 ">
          {/* Quantity Control */}
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={handleDecreaseQty}
              // Disable button if cart operation is loading or parent is fetching data
              disabled={isLoading || isFetching}
              className="p-1 md:p-2 text-gray-500 hover:text-gray-800"
            >
              <FaMinus />
            </button>
            {/* Display current quantity */}
            <span className="px-2 md:px-3">{OrderItem.cartQuantity}</span>
            <button
              onClick={handleIncreaseQty}
              // Disable button if cart operation is loading or parent is fetching data
              disabled={isLoading || isFetching}
              className="p-1 md:p-2 text-gray-500 hover:text-gray-800"
            >
              <FaPlus />
            </button>
          </div>

          {/* Remove Button */}
          <button
            onClick={handleRemoveFromCart}
            // Disable button if cart operation is loading or parent is fetching data
            disabled={isLoading || isFetching}
            className="text-red-500 hover:text-red-700 "
          >
            <MdDeleteOutline size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderItem;