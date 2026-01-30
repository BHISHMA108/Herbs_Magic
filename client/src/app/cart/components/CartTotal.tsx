'use client';
import { OrderItemtype } from '@/types/types';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';

interface CartTotalProps {
  order: OrderItemtype[];
  disable?: boolean;
}

// Helper Functions
const calculateSubTotal = (order: OrderItemtype[]) => {
  let sum = 0;
  order.forEach((o) => {
    sum += o.mrpPrice * o.cartQuantity;
  });
  return sum;
};

const calculateDiscount = (order: OrderItemtype[]) => {
  let discount = 0;
  order.forEach((o) => {
    discount += (o.mrpPrice - o.sellingPrice) * o.cartQuantity;
  });
  return discount;
};


const CartTotal: React.FC<CartTotalProps> = ({ order, disable = false }) => {
  const subTotal = calculateSubTotal(order); // Total MRP
  const discount = calculateDiscount(order); // Total Discount
  const finalPriceBeforeDelivery = subTotal - discount; // Price after discount

  // --- Updated Delivery Charge Logic ---
  let deliveryChargeDisplay: string;
  let deliveryChargeValue: number;

  if (finalPriceBeforeDelivery < 500) {
    deliveryChargeDisplay = '₹40';
    deliveryChargeValue = 40;
  } else if (finalPriceBeforeDelivery <= 800) { // 500 to 800 (inclusive)
    deliveryChargeDisplay = '₹70';
    deliveryChargeValue = 70;
  } else { // Above 800
    // Assuming Free delivery above 800, adjust if needed
    deliveryChargeDisplay = 'Free';
    deliveryChargeValue = 0;
  }
  // --- End of Updated Logic ---

  const totalAmount = finalPriceBeforeDelivery + deliveryChargeValue; // Correct Total Amount
  const router = useRouter();

  return (
    <div className="flex flex-col items-start w-full bg-white rounded-lg">
      <div className="p-0 md:p-4 w-full">
        <h2 className="font-semibold text-lg mb-4">Order Summary</h2>

        <div className="flex flex-col w-full mb-0 md:mb-4">
          {/* Price Details */}
          <div className="flex justify-between text-sm text-gray-700 mb-2">
            {/* Using subTotal (MRP) here for clarity of initial price */}
            <span>Price ({order.length} Items)</span>
            <span>₹{subTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-700 mb-2">
            <span>Discount</span>
            <span className="text-green-600">- ₹{discount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-700 mb-2">
            <span>Delivery Charge</span>
            {/* Use the calculated display string and check value for styling */}
            <span className={deliveryChargeValue === 0 ? 'text-green-600' : ''}>
              {deliveryChargeDisplay}
            </span>
          </div>
          <hr className="my-2" />
          <div className="flex justify-between font-semibold text-lg text-gray-800 mb-1 md:mb-4">
            <span>Total Amount</span>
            <span>₹{totalAmount.toFixed(2)}</span>
          </div>
        </div>

        {/* Checkout Button - Desktop */}
        {!disable && (
          <div className="hidden md:flex justify-center w-full mt-4">
            <button
              className="w-full py-3 px-4 text-white font-medium rounded-lg bg-primary hover:bg-opacity-90 transition"
              onClick={() => router.push('/order/shipping')}
            >
              Place Order
            </button>
          </div>
        )}
      </div>

      {/* Mobile Bottom Section */}
      {!disable && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white p-4 shadow-lg border-t flex items-center justify-between z-50">
          <div>
            <p className="text-lg font-semibold">₹{totalAmount.toFixed(2)}</p>
            {/* Show total savings (discount) */}
            <p className="text-sm text-green-600">Saving ₹{discount.toFixed(2)}</p>
          </div>
          <button
            className="py-3 px-6 rounded-lg text-white font-medium bg-primary"
            onClick={() => router.push('/order/shipping')}
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
};

export default CartTotal;
