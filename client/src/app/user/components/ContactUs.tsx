"use client";
import React from "react";

const ContactUs = () => {
  return (
    <div className="bg-[#EAEEAF] min-[320px]:w-[300px] sm:w-[400px] md:w-[400px] lg:w-[400px] flex flex-col flex-no-wrap justify-center py-8 px-4 my-6 rounded-[15px]">
      <p
        style={{
          color: "#24423A",
          fontFamily: "Inter",
          fontSize: "18px",
          fontStyle: "normal",
          fontWeight: "800",
          lineHeight: "normal",
          letterSpacing: "0.9px",
          textTransform: "capitalize",
          marginBottom: "25px",
          textAlign: "center",
        }}
        className=""
      >
        Contact Us
      </p>
      <div className="flex flex-col flex-no-wrap justify-center items-start">
        <p
          style={{
            color: "#24423A",
            fontFamily: "Inter",
            fontSize: "12px",
            fontStyle: "normal",
            fontWeight: "500",
            lineHeight: "normal",
            letterSpacing: "0.6px",
            margin: "12px 0px",
          }}
        >
          Email : herbsmagic@gmail.com
        </p>
        <p
          style={{
            color: "#24423A",
            fontFamily: "Inter",
            fontSize: "12px",
            fontStyle: "normal",
            fontWeight: "500",
            lineHeight: "normal",
            letterSpacing: "0.6px",
            margin: "12px 0px",
          }}
        >
          WhatsApp Number : 5767484795
        </p>
        <p
          style={{
            color: "#24423A",
            fontFamily: "Inter",
            fontSize: "12px",
            fontStyle: "normal",
            fontWeight: "500",
            lineHeight: "normal",
            letterSpacing: "0.6px",
            margin: "12px 0px",
          }}
        >
          Address : Pune , Maharashtra , India
        </p>
      </div>
    </div>
  );
};

export default ContactUs;
