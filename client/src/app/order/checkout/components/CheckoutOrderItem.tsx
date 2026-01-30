import { removeFromCart } from '@/redux/Features/cart/cartSlice';
import { decreaseQty, deleteItem, increaseQty } from '@/redux/Features/order/orderSlice';
import { AppDispatch } from '@/redux/store';
import { OrderItemtype } from '@/types/types'
import Image from 'next/image'
import React from 'react'
import toast from 'react-hot-toast';
import { FaPlus, FaMinus } from 'react-icons/fa'
import { MdDelete, MdDeleteOutline } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';

interface CheckoutOrderItem {
    OrderItem: OrderItemtype,
    refetch?: () => void
    isFetching?: boolean
}

const CheckoutOrderItem: React.FC<CheckoutOrderItem> = ({ OrderItem, refetch, isFetching }) => {
    const dispatch = useDispatch<AppDispatch>()
    const { isLoading } = useSelector((state: any) => state.cart) // track cart loading state to disable actions

    // Decrease item quantity – guard against going below 1
    const handleDecreaseQty = () => {
        if (OrderItem.cartQuantity === 1) {
            toast('Quantity cannot be made 0')
            return
        }
        dispatch(decreaseQty(OrderItem._id))
    }

    // Increase item quantity
    const handleIncreaseQty = () => {
        dispatch(increaseQty(OrderItem._id))
    }

    // Remove item from order & optionally refetch list
    const handleRemoveFromCart = async () => {
        dispatch(deleteItem(OrderItem._id))
        toast.success('Item removed from Order')
        if (refetch) {
            refetch()
        }
    }

    return (
        <div className='relative flex gap-2 pb-[5px] border rounded-[20px] bg-[#EDF7FF] m-3'>
            {/* Product image */}
            <div className='min-w-[30%] flex items-center justify-center ml-[25px]'>
                <div className='w-full h-[136px] relative'>
                    <Image src={OrderItem.image.imageData || '/images/sample-product-image.png'} fill alt='product' className='object-contain' />
                </div>
            </div>
            {/* Details & actions */}
            <div className='flex flex-col gap-2 overflow-hidden w-full'>
                <div className='mt-[15px] text-[18px] text-[#24423A] font-bold capitalize line-clamp-2 '>{OrderItem.productName}</div>
                <div className='text-[#24423A] text-[20px] ml-2'>₹ {OrderItem.sellingPrice}</div>
                <div className='flex justify-between items-center px-1'>
                    {/* Quantity controls */}
                    <div className='flex justify-between items-center gap-1'>
                        <button disabled={isLoading || isFetching}>
                            <FaMinus className='flex items-center justify-center bg-primary rounded-full text-white p-1 hover:bg-bg-dark hover:text-primary cursor-pointer' size={18} onClick={handleDecreaseQty} />
                        </button>
                        <p className='flex items-center justify-center text-[18px] font-semibold p-1'>{OrderItem.cartQuantity}</p>
                        <button disabled={isLoading || isFetching}>
                            <FaPlus className='flex items-center justify-center bg-primary rounded-full text-white p-1 hover:bg-bg-dark hover:text-primary cursor-pointer' size={18} onClick={handleIncreaseQty} />
                        </button>
                    </div>
                    {/* Delete action */}
                    <div className='flex items-center justify-center mr-2'>
                        <button disabled={isLoading || isFetching}>
                            <MdDeleteOutline className='cursor-pointer text-primary bg-bg-light hover:bg-primary hover:text-white rounded-full p-1 transition' size={35} onClick={handleRemoveFromCart} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CheckoutOrderItem