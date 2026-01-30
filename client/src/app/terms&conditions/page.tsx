"use client";
import React from "react";

const Page = () => {
  return (
    <div className="flex flex-col flex-no-wrap justify-center items-center ">
      <div className="flex items-center flex-grow my-2 min-[320px]:w-[320px] sm:w-[500px] md:w-[700px] lg:w-[900px]">
        <hr
          style={{ background: "rgba(72, 74, 73, 1)" }}
          className="text-[#fff] w-full h-[2px]"
        />
        <p className="w-full text-[#24423A] text-[19px] non-italic text-center font-bold leading-normal tracking-[0.95px] uppercase p-1">
          Terms & Conditions
        </p>
        <hr
          style={{ background: "rgba(72, 74, 73, 1)" }}
          className="text-[#fff] w-full h-[2px]"
        />
      </div>
      <div className="flex flex-col flex-no-wrap justify-center items-start min-[320px]:w-[320px] sm:w-[500px] md:w-[700px] lg:w-[900px] px-4">
        {termsandconditionsArray?.map((tandc, index) => {
          return (
            <div
              key={index}
              className="flex flex-col flex-no-wrap justify-center items-start my-4"
            >
              <p className="w-full text-[#24423A] text-[18px] non-italic font-bold leading-normal tracking-[0.7px] p-1">
                {index + 1}.&nbsp;{tandc?.title}
              </p>
              <p className="w-full text-[#24423A] text-[16px] non-italic text-justify font-medium leading-normal tracking-[0.44px] px-[20px]">
                {tandc?.content}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Page;

const termsandconditionsArray = [
  {
    title: "Acceptance of Terms",
    content:
      " By accessing and using the Herbs Magic website, you agree to comply with and be bound by these Terms and Conditions.",
  },
  {
    title: "Use of the Website",
    content:
      "You must be at least 18 years old or have legal parental or guardian consent to use this Website. You agree not to use the Website for any unlawful purposes or in violation of these Terms and Conditions.",
  },
  {
    title: "Product Information",
    content:
      "The information provided on the Website regarding Herbs Magic products is for general informational purposes only. We make every effort to ensure the accuracy of product details, but we do not warrant the completeness, accuracy, or reliability of this information.",
  },
  {
    title: "Ordering and Payment",
    content:
      "By placing an order on the Website, you agree to pay the specified price for the products and any applicable taxes or shipping fees. Payment information is processed securely, and your data is protected according to our Privacy Policy.",
  },
  {
    title: "Returns and Refunds",
    content:
      'Refer to our "Refund and Return Policy" for detailed information regarding returns and refunds.',
  },
  {
    title: "Intellectual Property",
    content:
    "All content on the Website, including text, images, logos, and trademarks, is the property of Herbs Magic and protected by applicable copyright and trademark laws.",
  },
  {
    title: "Privacy",
    content:
      "Your use of the Website is governed by our Privacy Policy, which outlines how we collect, use, and protect your personal information.",
  },
  {
    title: "Changes to Terms and Conditions",
    content:
      "We reserve the right to modify or update these Terms and Conditions at any time. Any changes will be posted on the Website.",
  },
  {
    title: "Contact Us",
    content:
      " If you have questions or concerns about these Terms and Conditions, please contact us at Admin@theherbsmagic.com .",
  },
];