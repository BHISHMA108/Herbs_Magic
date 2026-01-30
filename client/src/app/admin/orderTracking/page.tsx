"use client"
import { Input } from "@mui/material";
// import CircularProgress from "@mui/material";
import { useState } from "react";
import axios from "axios";
import { Ordertype } from "@/types/types";


const Page = () => {
    const [order, setOrder] = useState<any | null>(null);
    const [orderId, setOrderID] = useState<Number>(0);
    const handleSubmit = async (e : any) => {
        e.preventDefault();
        await axios.get("/api/getOrderbyID/" + orderId).then((res) => {
            setOrder(res.data.order[0]);
            console.log(order)
        });
    }


    return (
      <div className="mb-10">
        <div className="flex justify-center">
          <div>
            <div className="text-center font-[700] text-[25px] mt-5 mb-10">
              ORDER TRACKING PAGE
            </div>
            <div className="pb-3">
              <h1 className="font-[600]">Enter Order ID: </h1>
              <p className="opacity-50 text-[13px]">
                * Enter only Order Number i.e. if OrderID: OID1234, Enter 1234
              </p>
            </div>
            <div className=" text-center">
              <Input
                type="number"
                className="w-[80%] bg-white border-[1px] rounded-[4px] px-3"
                onChange={(e: any) => {
                  setOrderID(e.target.value);
                }}
              ></Input>
            </div>
            <div className="text-center mt-5">
              {" "}
              <button
                className="ml-3 px-5 py-2 bg-primary text-white rounded-[10px]"
                onClick={(e) => {
                  handleSubmit(e);
                }}
              >
                Submit
              </button>
            </div>
          </div>
        </div>

        {order ? (
          <div className="flex justify-center mt-10 w-full">
            <div className="w-[70%] md:[60%] px-auto">
              <div className="flex justify-center gap-2 items-center font-[600] text-[20px]">
                <h1 className="text-center">Order: </h1>
                <h1 className="text-center underline">#{order.orderId}</h1>
              </div>
              <div className="w-full">
                <div className="font-[600] text-[18px] my-3">
                  <h1>Order Details: </h1>
                </div>
                <div className="md:grid grid-cols-[2fr_2fr]">
                  <div className="flex gap-3">
                    <h1>Order ID: </h1>
                    <h1>#{order.orderId}</h1>
                  </div>
                  <div className="flex gap-3">
                    <h1>Order Date: </h1>
                    <h1>
                      {order.orderDate.split("-")[2].slice(0, 2)} /{" "}
                      {order.orderDate.split("-")[1]} /{" "}
                      {order.orderDate.split("-")[0]}
                    </h1>
                  </div>
                  <div className="flex gap-3">
                    <h1>Total Price: </h1>
                    <h1>
                      <span>&#8377;</span>
                      {order.finalTotalPrice}
                    </h1>
                  </div>
                  {/* <div className="flex gap-3">
                                    <h1>Order ID: </h1>
                                    <h1>#{order.totalPrice}</h1>
                                </div> */}
                </div>
              </div>

              <div>
                <div className="font-[600] text-[18px] my-3">
                  <h1>Customer Details: </h1>
                </div>
                <div className="md:grid grid-cols-[2fr_2fr]">
                  <div className="flex gap-3">
                    <h1>Name: </h1>
                    <h1>{order.deliveryAddress.Name}</h1>
                  </div>
                  <div className="flex gap-3">
                    <h1>Contact: </h1>
                    <h1>{order.deliveryAddress.Phone}</h1>
                  </div>
                  <div className="flex gap-3">
                    <h1>Address: </h1>
                    <h1>
                      {order.deliveryAddress.City},{" "}
                      {order.deliveryAddress.State}{" "}
                    </h1>
                  </div>
                  <div className="flex gap-3">
                    <h1>Pincode: </h1>
                    <h1>{order.deliveryAddress.Pincode}</h1>
                  </div>
                </div>
              </div>

              <div>
                <div className="font-[600] text-[18px] my-3">
                  <h1>Payment Details: </h1>
                </div>
                <div className="md:grid grid-cols-[2fr_2fr] gap-2">
                  <div className="flex gap-3">
                    <h1>Payment ID: </h1>
                    <h1 className="underline">#{order.paymentId}</h1>
                  </div>
                  <div className="flex gap-3">
                    {/* <h1>Payment Mode: </h1>
                                    <h1>{order.paymentMode}</h1> */}
                  </div>
                  <div className="flex gap-3">
                    <h1>Payment Mode: </h1>
                    <h1 className="">{order.paymentMode}</h1>
                  </div>
                  <div className="flex gap-3">
                    <h1>Payment Date: </h1>
                    <h1 className="">
                      {order.paymentDate.split("-")[2].slice(0, 2)} /{" "}
                      {order.paymentDate.split("-")[1]} /{" "}
                      {order.paymentDate.split("-")[0]}
                    </h1>
                  </div>
                  <div className="flex gap-3">
                    <h1>Payment Agent: </h1>
                    <h1 className="">{order.paymentAgent}</h1>
                  </div>
                </div>
              </div>

              {/* <div>
                            <div className="font-[600] text-[18px]">
                                <h1>Order Details: </h1>
                            </div>
                            <div className="grid grid-cols-[2fr_2fr]">
                                <div className="flex gap-3">
                                    <h1>Order ID: </h1>
                                    <h1>#{order.orderId}</h1>
                                </div>
                                <div className="flex gap-3">
                                    <h1>Order Date: </h1>
                                    <h1>{order.orderDate}</h1>
                                </div>
                            </div>
                        </div>
                         */}
            </div>
          </div>
        ) : (
          ""
        )}

        <div></div>
      </div>
    );
}

export default Page;