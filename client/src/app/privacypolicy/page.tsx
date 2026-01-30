"use client";
import React from "react";
import Head from "next/head"; // Import Head for SEO

const Page = () => {
  return (
    <>
      <Head>
        <link rel="canonical" href="https://theherbsmagic.com/cart" />
      </Head>

      <div className="flex flex-col flex-no-wrap justify-center items-center ">
        <div className="flex items-center flex-grow my-2 min-[320px]:w-[320px] sm:w-[500px] md:w-[700px] lg:w-[900px]">
          <hr
            style={{ background: "rgba(72, 74, 73, 1)" }}
            className="text-[#fff] w-full h-[2px]"
          />
          <p className="w-full text-[#24423A] text-[19px] non-italic text-center font-bold leading-normal tracking-[0.95px] uppercase p-1">
            Privacy Policy
          </p>
          <hr
            style={{ background: "rgba(72, 74, 73, 1)" }}
            className="text-[#fff] w-full h-[2px]"
          />
        </div>

        <div className="flex flex-col flex-no-wrap justify-center items-start min-[320px]:w-[320px] sm:w-[500px] md:w-[700px] lg:w-[900px] px-4">
          {privacypolicyArray?.map((pandp, index) => {
            return (
              <div
                key={index}
                className="flex flex-col flex-no-wrap justify-center items-start my-4"
              >
                <p className="w-full text-[#24423A] text-[18px] non-italic font-bold leading-normal tracking-[0.7px] p-1">
                  {index + 1}.&nbsp;{pandp?.title}
                </p>
                <p className="w-full text-[#24423A] text-[16px] non-italic  font-medium leading-normal tracking-[0.44px]  px-[20px]">
                  {pandp?.content}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex items-center flex-grow my-2 min-[320px]:w-[320px] sm:w-[500px] md:w-[700px] lg:w-[900px]">
          <hr
            style={{ background: "rgba(72, 74, 73, 1)" }}
            className="text-[#fff] w-full h-[2px]"
          />
          <p className="w-full text-[#24423A] text-[19px] non-italic text-center font-bold leading-normal tracking-[0.95px] uppercase p-1">
            Refund & Return Policy
          </p>
          <hr
            style={{ background: "rgba(72, 74, 73, 1)" }}
            className="text-[#fff] w-full h-[2px]"
          />
        </div>

        <div className="flex flex-col flex-no-wrap justify-center items-start min-[320px]:w-[320px] sm:w-[500px] md:w-[700px] lg:w-[900px] px-4">
          <div className="flex flex-col flex-no-wrap justify-center items-start my-4">
            <p className="w-full text-[#24423A] text-[18px] non-italic font-bold leading-normal tracking-[0.7px] p-1">
              Effective Date
            </p>
            <p className="w-full text-[#24423A] text-[16px] non-italic text-justify font-medium leading-normal tracking-[0.44px] py-[18px] px-[20px]">
              At Herbs Magic, we are committed to providing you with
              high-quality herbal and Ayurvedic products. We understand that
              there may be circumstances where you need to return a product or
              request a refund. This policy outlines the terms and conditions
              for returns and refunds on products purchased from our website.
            </p>
          </div>

          {refundreturnpolicyArray?.map((randr, index) => {
            return (
              <div
                key={index}
                className="flex flex-col flex-no-wrap justify-center items-start my-4"
              >
                <p className="w-full text-[#24423A] text-[18px] non-italic font-bold leading-normal tracking-[0.7px] p-1">
                  {index + 1}.&nbsp;{randr?.title}
                </p>
                <p className="w-full text-[#24423A] text-[16px] non-italic font-medium leading-normal tracking-[0.44px]  px-[20px]">
                  {randr?.content}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};



const refundreturnpolicyArray = [
  {
    title: "Return Eligibility",
    content:
      "You may request a return or exchange within 7 days from the date of purchase. Only on eligible products To be eligible for a return, the product must be unused, in its original packaging, and in the same condition as when you received it. Some products, such as personalized or perishable items, may not be eligible for return. We will clearly specify such items on the product page.",
  },
  {
    title: "Return Process",
    content:
      "To initiate a return, please contact our customer support team to obtain a Return Authorization (RA) number. Include the RA number on the return package and enclose a copy of the original purchase receipt. Ship the product(s) to the address provided by our customer support team.",
  },
  {
    title: "Refund Process",
    content:
      "Once we receive your returned item(s), our team will inspect it to ensure it meets our return eligibility criteria. If the return is approved, we will process a refund to the original payment method within 14 business days. Please note that shipping fees are non-refundable unless the return is due to an error on our part.",
  },
  {
    title: "Damaged or Defective Items",
    content:
      " If you receive a damaged or defective product, please contact us immediately. We will provide instructions for returning the item or may offer a replacement or refund, depending on product availability and your preference.",
  },
  {
    title: "Cancellations",
    content:
      "If you wish to cancel an order, please notify us as soon as possible. Orders can only be canceled before they are shipped. Once shipped, our standard return policy applies. ",
  },
  {
    title: "Contact Us",
    content:
      "For any questions or concerns related to returns, refunds, or cancellations, please contact our customer support team through contact us section or by filling contact us form",
  },
  {
    title: "Changes to Privacy Policy",
    content:
      "We reserve the right to modify or update this policy at any time. Any changes will be posted on our website. By shopping with Herbs Magic, you agree to adhere to this Refund and Return Policy. We appreciate your trust in our products and services.",
  },
];

const privacypolicyArray = [
  {
    title: "Information Collection",
    content:
      "We collect personal information such as name, email address, shipping address, and payment details when you make a purchase on our Website.",
  },
  {
    title: "Use of Information",
    content:
      "We use your information to process orders, provide customer support, and improve our products and services. We may use your email address to send you updates, newsletters, and promotional offers, but you can opt out at any time.",
  },
  {
    title: "Data Security",
    content:
      "We implement industry-standard security measures to protect your personal information from unauthorized access or disclosure.",
  },
  {
    title: "Sharing Information",
    content:
      "We do not sell, trade, or rent your personal information to third parties. We may share information with trusted service providers who assist us in operating our Website and fulfilling orders.",
  },
  {
    title: "Cookies",
    content:
      "We use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings.",
  },
  {
    title: "Children's Privacy",
    content:
      "Our Website is not directed at children under 13, and we do not knowingly collect personal information from children.",
  },
  {
    title: "Changes to Privacy Policy",
    content:
      "We reserve the right to modify or update this Privacy Policy at any time. Any changes will be posted on the Website.",
  },
  {
    title: "Contact Us",
    content:
      "If you have questions or concerns about your privacy or this Privacy Policy, please contact us at [Insert Contact Information].",
  },
];

export default Page;