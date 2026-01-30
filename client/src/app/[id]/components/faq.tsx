import React, { useState } from 'react';
import { IoIosArrowUp } from "react-icons/io";

interface FAQProps {
  faqs: {
    category: string;
    question: string;
    answer: string;
  }[];
}

const FAQ: React.FC<FAQProps> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(true); // State to toggle between limited and full FAQs

  const toggleAnswer = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="mt-4 px-6">
    <h2 className="text-[24px] font-medium font-Lato mb-4">FAQ</h2>
    <div className="space-y-6">
      {faqs.map((faq, index) => (
        <div key={index} className="border-b pb-4">
          <div
            className="flex justify-between items-center cursor-pointer"
            onClick={() => toggleAnswer(index)}
          >
            <h3 className="font-semibold text-lg flex-1">{faq.question}</h3>
            {/* <span
              className={`sm:text-5xl text-3xl transition-transform ml-4 ${
                openIndex === index ? 'rotate-0' : 'rotate-180'
              }`}
            >^
            </span> */}
            {
              openIndex === index ? (
              <IoIosArrowUp className="sm:text-3xl text-2xl transition-transform ml-4 rotate-0" />
              ) : (
              <IoIosArrowUp className="sm:text-3xl text-2xl transition-transform ml-4 rotate-180" />
              )
            }
          </div>
          {openIndex === index && (
            <p className="text-gray-600 mt-2">{faq.answer}</p>
          )}
        </div>
      ))}
    </div>
    </div>
  );
};

export default FAQ;
