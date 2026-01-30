"use client";
import React from "react";
import Image from "next/image";

const OrdersInfo = () => {
  return (
    <div className="flex flex-col flex-no-wrap justify-center items-start">
      <p
        style={{
          color: "#000",
          fontFamily: "Inter",
          fontSize: "20px",
          fontStyle: "normal",
          fontWeight: "800",
          lineHeight: "normal",
          letterSpacing: "0.6px",
          margin: "12px 0px",
          textAlign: "left",
        }}
      >
        Your Orders
      </p>
      <div className="flex flex-col flex-no-wrap justify-center items-center">
        <div
          className="flex flex-row flex-no-wrap justify-between items-end min-[320px]:w-[300px] sm:w-[500px] md:w-[600px] sm:p-4 relative my-2"
          style={{
            borderRadius: "10px",
            background: "#EAEEAF",
            boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)",
          }}
        >
          <div
            style={{
              height: "80px",
              flexShrink: 0,
              backgroundColor: "#CBE3B9",
              borderRadius: "30px",
              strokeWidth: "2px",
              stroke: "rgba(176, 202, 195, 0.20)",
              filter: "drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))",
              margin: "6px 12px",
            }}
            className="min-[320px]:w-[100px] sm:w-[180px]"
          >
            <Image
              className="absolute bottom-1"
              src="/images/sample.svg"
              alt="star"
              width={160}
              height={160}
              style={{
                width: "160px",
                height: "160px",
                flexShrink: 0,
                padding: "2px",
                textAlign: "left",
              }}
            />
          </div>
          <div
            className="flex flex-col flex-no-wrap justify-center items-start "
            style={{ margin: "6px 12px" }}
          >
            <p
              style={{
                color: "#24423A",
                fontFamily: "Inter",
                fontSize: "14px",
                fontStyle: "normal",
                fontWeight: "700",
                lineHeight: "normal",
                letterSpacing: "0.6px",
                margin: "8px 0px",
              }}
            >
              To be delivered on 2023-10-05
            </p>
            <p
              style={{
                color: "#24423A",
                fontFamily: "Inter",
                fontSize: "10px",
                fontStyle: "normal",
                fontWeight: "500",
                lineHeight: "normal",
                letterSpacing: "0.6px",
                margin: "8px 0px",
                textTransform: "capitalize",
              }}
            >
              1 item
            </p>
            <p
              style={{
                color: "#24423A",
                fontFamily: "Inter",
                fontSize: "12px",
                fontStyle: "normal",
                fontWeight: "700",
                lineHeight: "normal",
                letterSpacing: "0.6px",
                margin: "8px 0px",
                textTransform: "capitalize",
              }}
            >
              Order ID : OID15
            </p>
            <p
              style={{
                color: "#0B8358",
                fontFamily: "Inter",
                fontSize: "12px",
                fontStyle: "normal",
                fontWeight: "700",
                lineHeight: "normal",
                letterSpacing: "0.6px",
                margin: "8px 0px",
                textTransform: "capitalize",
              }}
            >
              Total Price
            </p>
            <p
              style={{
                color: "#24423A",
                fontFamily: "Inter",
                fontSize: "12px",
                fontStyle: "normal",
                fontWeight: "700",
                lineHeight: "normal",
                letterSpacing: "0.6px",
                margin: "8px 0px",
                textTransform: "capitalize",
              }}
            >
              $ 584
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrdersInfo;
