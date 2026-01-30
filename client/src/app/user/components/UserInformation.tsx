"use client";
import React from "react";
import Image from "next/image";

const UserInformation = () => {
  return (
    <div
      className="min-[320px]:w-[320px] sm:w-[500px] md:w-[560px] bg-[white]"
      style={{
        display: "flex",
        flexDirection: "column",
        flexWrap: "nowrap",
        justifyContent: "center",
        alignItems: "center",

        minHeight: "757px",
        flexShrink: 0,
        borderRadius: "15px",
        border: "2px solid rgba(72, 74, 73, 0.62)",
        boxShadow:
          "0px 4px 4px 0px rgba(0, 0, 0, 0.25), 0px -4px 4px 0px rgba(0, 0, 0, 0.25)",
      }}
    >
      <Image
        alt="user"
        src="/images/MaleUser.svg"
        width={135}
        height={127}
        style={{ width: "135px", height: "127px", flexShrink: 0 }}
      />
      <p
        style={{
          color: "#24423A",
          fontFamily: "Inter",
          fontSize: "15px",
          fontStyle: "normal",
          fontWeight: 400,
          lineHeight: "normal",
          textDecorationLine: "underline",
          marginBottom: "30px",
        }}
      >
        Edit Profile Photo
      </p>
      <div className="flex flex-col flex-no-wrap justify-center items-start">
        <div style={{ margin: "10px 8px" }}>
          <label
            htmlFor="firstName"
            style={{
              color: "#24423A",
              fontFamily: "Inter",
              fontSize: "20px",
              fontStyle: "normal",
              fontWeight: 500,
              lineHeight: "normal",
            }}
          >
            First Name :{" "}
          </label>
          <input
            type="text"
            name="firstName"
            id="firstName"
            style={{
              borderRadius: "12px",
              border: "1px solid #484A49",
              background: "#F7FFEC",
              width: "300px",
              height: "53px",
              flexShrink: 0,
              padding: "5px 10px",
              margin: "8px 0px",
            }}
          />
        </div>
        <div style={{ margin: "10px 8px" }}>
          <label
            htmlFor="lastName"
            style={{
              color: "#24423A",
              fontFamily: "Inter",
              fontSize: "20px",
              fontStyle: "normal",
              fontWeight: 500,
              lineHeight: "normal",
            }}
          >
            Last Name :{" "}
          </label>
          <input
            type="text"
            name="lastName"
            id="lastName"
            style={{
              borderRadius: "12px",
              border: "1px solid #484A49",
              background: "#F7FFEC",
              width: "300px",
              height: "53px",
              flexShrink: 0,
              padding: "5px 10px",
              margin: "8px 0px",
            }}
          />
        </div>
        <div style={{ margin: "10px 8px" }}>
          <label
            htmlFor="email"
            style={{
              color: "#24423A",
              fontFamily: "Inter",
              fontSize: "20px",
              fontStyle: "normal",
              fontWeight: 500,
              lineHeight: "normal",
            }}
          >
            Email :{" "}
          </label>
          <input
            type="text"
            name="email"
            id="email"
            style={{
              borderRadius: "12px",
              border: "1px solid #484A49",
              background: "#F7FFEC",
              width: "300px",
              height: "53px",
              flexShrink: 0,
              padding: "5px 10px",
              margin: "8px 0px",
            }}
          />
        </div>
        <div style={{ margin: "10px 8px" }}>
          <label
            htmlFor="contactNumber"
            style={{
              color: "#24423A",
              fontFamily: "Inter",
              fontSize: "20px",
              fontStyle: "normal",
              fontWeight: 500,
              lineHeight: "normal",
            }}
          >
            Contact Number :{" "}
          </label>
          <input
            type="number"
            name="contactNumber"
            id="contactNumber"
            style={{
              borderRadius: "12px",
              border: "1px solid #484A49",
              background: "#F7FFEC",
              width: "300px",
              height: "53px",
              flexShrink: 0,
              padding: "5px 10px",
              margin: "8px 0px",
            }}
          />
        </div>
        <div style={{ margin: "10px 8px" }}>
          <label
            htmlFor="gender"
            style={{
              color: "#24423A",
              fontFamily: "Inter",
              fontSize: "20px",
              fontStyle: "normal",
              fontWeight: 500,
              lineHeight: "normal",
            }}
          >
            Gender :{" "}
          </label>
          <input
            type="text"
            name="gender"
            id="gender"
            style={{
              borderRadius: "12px",
              border: "1px solid #484A49",
              background: "#F7FFEC",
              width: "300px",
              height: "53px",
              flexShrink: 0,
              padding: "5px 10px",
              margin: "8px 0px",
            }}
          />
        </div>
      </div>
      <button className="bg-[#24423A] py-4 px-8 my-6 rounded-[30px] text-white">
        UPDATE
      </button>
    </div>
  );
};

export default UserInformation;
