"use client";
import React, { useState } from "react";
<link href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700&display=swap" rel="stylesheet"></link>

const FAQPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Order", "Payment", "Return", "Coupons"];

  const faqArray = [
    {
      category: "Order",
      question: "How can I place an order?",
      answer: "You can place an order by selecting products and checking out.",
    },
    {
      category: "Order",
      question: "How will I know if my order has been confirmed?",
      answer: "You will receive an email confirmation after placing your order.",
    },
    {
      category: "Payment",
      question: "Are there any shipping fees?",
      answer: "Shipping fees depend on your location and order amount.",
    },
    {
      category: "Order",
      question: "What is the estimated time for my order?",
      answer: "Around 3-4 days.",
    },
    {
      category: "Order",
      question: "Do you offer international shipping?",
      answer: "No.",
    },
    {
      category: "Order",
      question: "Can I combine multiple orders into one shipment?",
      answer: "Yes.",
    },
    {
      category: "Order",
      question: "How can I apply a discount code to my order?",
      answer: "Yes.",
    },
    {
      category: "Order",
      question: "Can I pre-order items that are out of stock?",
      answer: "Yes.",
    },
    {
      category: "Order",
      question: "What should I do if my order is missing an item?",
      answer: "Yes.",
    },
    {
      category: "Order",
      question: "Are there any restrictions on shipping to P.O. boxes?",
      answer: "Yes.",
    },
  ];

  const filteredFAQs = faqArray.filter(
    (faq) =>
      (selectedCategory === "All" || faq.category === selectedCategory) &&
      faq.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen py-8 px-4 sm:w-full sm:px-10 lg:px-18 bg-white">
      {/* Heading, description, search, and category buttons flush to the left */}
      <div className="flex flex-col items-start w-full">
        <h1 className="text-2xl font-bold text-[#064e3b] mb-2 ml-2 sm:ml-4">FAQ</h1>
        <p className="text-gray-700 mb-6 ml-2 sm:ml-4">Know more frequently asked questions</p>

        <input
          type="text"
          placeholder="Search your question"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md focus:outline-none mb-4 ml-2 sm:ml-4"
        />

        <div className="flex flex-wrap gap-2 mb-6 ml-2 sm:ml-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full border text-sm font-medium ${
                selectedCategory === category
                  ? "bg-[#24423A] text-white border-[#24423A]"
                  : "bg-white text-[#24423A] border-[#24423A]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Full-width FAQ items */}
      <div className="w-full space-y-2">
        {filteredFAQs.map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>

      {/* Buttons aligned to the left */}
      <div className="flex flex-col sm:flex-row justify-center mt-8 space-y-2 sm:space-y-0 sm:space-x-4 w-full px-2 sm:px-4">
        <button className="px-4 py-2 border border-[#24423A] text-[#064e3b] rounded-md w-full sm:w-auto">
          Contact Us
        </button>
        <button className="px-4 py-2 bg-[#24423A] text-white rounded-md w-full sm:w-auto">
          Ask a Question
        </button>
      </div>
    </div>
  );
};

type FAQItemProps = {
  question: string;
  answer: string;
};

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full border-b border-gray-300 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-left text-green-900 font-semibold text-lg"
        style={{ fontFamily: 'Lato, sans-serif', fontSize: '14px' }}
      >
        <span className="flex-grow">{question}</span> {/* Question fills available space */}
        <span className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
          {isOpen ? "↑" : "↓"} 
        </span>
      </button>
      {isOpen && <p className="mt-2 text-gray-700 text-base"
      style={{ fontFamily: 'Lato, sans-serif', fontSize: '14px' }}>{answer}</p>}
    </div>
  );
};

export default FAQPage;
