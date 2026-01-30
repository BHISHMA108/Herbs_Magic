import Image from "next/image";
import React from "react";
import Head from "next/head"; // Import Head to inject into <head>

const Page = () => {
  const headingClass =
    "text-[#24423A] text-center text-[22px] non-italic font-extrabold leading-[27.615px] tracking-[1.43px] uppercase md:text-[31px] md:font-[800] md:mt-10";
  const contentClass =
    "text-[#24423A] text-justify text-[22px] non-italic font-normal leading-[27.615px] tracking-[0.44px] p-[24px] md:text-[31px]";

  return (
    <>
      <Head>
        <link rel="canonical" href="https://theherbsmagic.com/" />
      </Head>
      <div className="flex flex-col items-center justify-center">
        Home Page
      </div>
    </>
  );
};

export default Page;
