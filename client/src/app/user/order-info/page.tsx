"use client";
import React from "react";
import Image from "next/image";
import { useQuery } from "react-query";
import axios from "axios";
import { useSelector } from "react-redux";
import { Ordertype } from "@/types/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Skeleton } from "@mui/material";

const Page = () => {
  const { user } = useSelector((state: any) => state.auth)
  const router = useRouter()

  const {
    data: orderData,
    isLoading,
    refetch,
    isFetching,
  } = useQuery<Ordertype[]>(
    ["orderData"],
    async () => {
      let res = await axios.get("/api/orders/", {
        headers: {
          Authorization: `Bearer ${user}`,
        },

      });
      return res.data.reverse()
    }, {
    refetchOnMount: true
  }
  );
  return (
    <div className="flex w-full flex-col flex-no-wrap justify-center mx-2 bg-white">
      <p className="text-[20px] font-bold tracking-[0.6px] my-3 text-left" >
        Your Orders
      </p>

      {isLoading && <div>Getting your Orders.....</div>}
      {isLoading && (
                <>
                <div className='flex my-2 mx-auto w-[90%] max-w-[775px] flex-col gap-3'>
                    <Skeleton variant="rounded"  height={150} />
                    <Skeleton variant="rounded"  height={150} />
                    <Skeleton variant="rounded"  height={150} />

                </div>
                </>
            )}
      {!isLoading && orderData && orderData.length === 0 && <div>You do not have any orders!</div>}
      <div className="flex  flex-col flex-no-wrap justify-center items-center mx-3">
        {orderData && orderData.length > 0 && orderData?.map((order, index: number) => (
          <div
            className="flex w-full cursor-pointer flex-row  items-end  relative my-2 p-2 gap-2 rounded-[10px] bg-[#EAEEAF]" key={index} onClick={()=>router.push(`/user/order-info/orderDetails/${order._id}`)}>
            <div className='cursor-pointer relative   min-w-[30%] h-full min-h-[152px]'>
              <Image
                className="object-contain"
                src={"/images/sample.svg"}
                alt="star"
                fill
              />
            </div>
            <div className="flex flex-col gap-1">
              <div>To be delivered On {order.deliveryDate.split('T')[0]}</div>
              <div>{order.orderDetails[0].length} items</div>
              <div>Order ID : {order.orderId}</div>
              <div>Total Price</div>
              <div>₹ {order.finalTotalPrice}</div>
              {order.orderStatus === 'Created' && <div>Order created. Yet to ship</div>}
              {order.orderStatus === 'Placed' && (
                <>
                  <div >Order Shipped!!</div>
                  <div>Tracking Id - {order.deliveryId}</div>
                  <Link rel="noopener noreferrer" target="_blank" href={order.trackingUrl } className='px-4 w-max py-2 rounded-md bg-primary text-white cursor-pointer' >Track Order</Link>
                </>
              )}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Page;
