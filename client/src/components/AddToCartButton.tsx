import useAuthModal from "@/hooks/useAuthModal";
import { AppDispatch } from "@/redux/store";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/redux/Features/cart/cartSlice";
import toast from "react-hot-toast";
import GoToCartButton from "./GoToCartButton";
import { twMerge } from "tailwind-merge";
import { getCart, reset } from "@/redux/Features/cart/cartSlice"; // Make sure to import your cart slice file
import { RootState } from "@/redux/store";
import { initializeOrder } from "@/redux/Features/order/orderSlice";
import { sendGAEvent } from "@next/third-parties/google";
import * as fbq from "../utils/fbTracker";

interface AddToCartButtonProps {
  id: string;
  productID: string;
  qtyCounter?: number;
  className?: string;
  newVersion?: boolean;
  productName?: string; // Add productName as a prop
  productPrice?: number; // Optionally add productPrice and currency if available
  currency?: string;
}
const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  id,
  productID,
  qtyCounter,
  className,
  newVersion = false,
  productName = "Product Name Placeholder", // Default product name, you can pass it as prop
  productPrice = 0, // Optional product price
  currency = "USD", // Optional currency
}) => {
  const [isCarted, setIsCarted] = React.useState(false);
  const authModal = useAuthModal();
  const { user, isLoading: userLoading } = useSelector(
    (state: any) => state.auth
  );

  const dispatch = useDispatch<AppDispatch>();
  const { cart, isLoading, isError, isSuccess, message } = useSelector(
    (state: RootState) => state.cart
  );

  React.useEffect(() => {
    dispatch(getCart());
  }, [dispatch]);
  React.useEffect(() => {
    if (isSuccess && cart.length === 0) {
      {
        //console.log("Cart is empty");
      }
    }
  }, [isSuccess, cart]);
  // console.log(id, "cart")
  // console.log(cart, "cartstatus")

  React.useEffect(() => {
    let cartIds: string[] = cart.map((item: any) => item.product);
    // console.log(cartIds, "cartIds",id, "id");
    // console.log("cartinclude",cart)
    if (cart.includes(id) || cartIds.includes(id)) {
      setIsCarted(true);
    } else {
      setIsCarted(false);
    }
  }, [cart, id]);

  const { order } = useSelector((state: any) => state.order);

  React.useEffect(() => {
    if (order.success) {
      setIsCarted(false);
    }
  }, [order]);

  const handleAddToCart = async (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
    if (!user) {
      return authModal.onOpen();
    }
    if (!isCarted) {
      await dispatch(
        addToCart({
          productID: productID,
          productQuantity: qtyCounter || 1,
        })
      );
      toast.success("Added to Cart!");

      sendGAEvent("event", "cart_add", { value: productID });

      if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', 'AddToCart', {
          content_ids: [productID], // Use productID as content_id
          content_type: 'product',
          content_name: productName, // Use productName prop
          value: productPrice, // Use productPrice prop if available
          currency: currency, // Use currency prop if available
        });
      }

      if (typeof window !== 'undefined' && window.gtag) {
        console.log("gtag", productID, productName, productPrice, currency);
        window.gtag('event', 'AddToCart', {
          items: [
            {
              content_ids: [productID], // Use productID as content_id
              content_type: 'product',
              content_name: productName, // Use productName prop
              value: productPrice, // Use productPrice prop if available
              currency: currency, // Use currency prop if available
            },
          ],
        });
      }
      setIsCarted(true);
    }
  };

  return (
    <>
      {newVersion ? (
        isCarted === false ? ( // Explicit check for false
          <button
            onClick={handleAddToCart}
            disabled={userLoading || isLoading}
            className={twMerge(
              "w-full bg-primary text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-primary-dark transition",
              className
            )}
          >
            Add To Cart
          </button>
        ) : (
          <GoToCartButton newVersion={true} />
        )
      ) : isCarted === false ? ( // Explicit check for false
        <button
          className={twMerge(
            `w-full bg-primary text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-primary-dark transition`,
            className
          )}
          onClick={handleAddToCart}
          disabled={userLoading || isLoading}
        >
          ADD TO CART
        </button>
      ) : (
        <GoToCartButton className={className} />
      )}

    </>
  );
};

export default AddToCartButton;