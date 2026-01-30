import Image from 'next/image'
import React, { useEffect, useMemo, useState } from 'react';
import { Producttype } from '@/types/types'
import {FaMinus, FaPlus} from 'react-icons/fa';
import parse from 'html-react-parser'


// import { useRouter } from 'next/navigation'

const responsive = {
	superLargeDesktop: {
		// the naming can be any, depends on you.
		breakpoint: { max: 4000, min: 3000 },
		items: 4,
	},
	desktop: {
		breakpoint: { max: 3000, min: 1024 },
		items: 4,
	},
	tablet: {
		breakpoint: { max: 1024, min: 530 },
		items: 2,
	},
	mobile: {
		breakpoint: { max: 530, min: 0 },
		items: 1,
	},
}

interface ProductIngredientProps {
	product: Producttype
}
interface Section {
	ingredient: string | React.ReactNode;
	desc: string;
}
const Ingredients: React.FC<ProductIngredientProps> = ({ product }) => {
  useEffect(() => {
      console.log("New-product:", product);
  }, [product]);

  // Process ingredients and descriptions correctly
  const sections: Section[] = useMemo(() => {
      if (!Array.isArray(product.specialIngredients)) return [];

      return product.specialIngredients.map((item) => ({
          ingredient: item.ingredient, // Correctly extract ingredient name
          desc: item.desc, // Correctly extract description
      }));
  }, [product.specialIngredients]);

  // State to track expanded sections
  const [expandedSections, setExpandedSections] = useState<number[]>([]);

  // Handle expand/collapse
  const toggleSection = (index: number) => {
      setExpandedSections((prev) =>
          prev.includes(index) ? prev.filter((id) => id !== index) : [...prev, index]
      );
  };

  return (
      <div className="mt-5">
          <div className="pl-[20px] text-primary text-[24px] font-Lato font-semibold">
              Ingredients
              <div className="space-y-2 mt-5">
                  {sections.map((section, index) => (
                      <div key={index} className="w-full max-w-full">
                          {/* Header Section */}
                          <div className="flex items-center">
                              <button
                                  onClick={() => toggleSection(index)}
                                  className="text-primary rounded-full"
                              >
                                  {expandedSections.includes(index) ? (
                                      <FaMinus size={12} />
                                  ) : (
                                      <FaPlus size={12} />
                                  )}
                              </button>
                              <h3 className="text-[18px] font-Lato font-medium ml-2">
                                  {section.ingredient}
                              </h3>
                          </div>

                          {/* Expandable Content */}
                          {expandedSections.includes(index) && (
                              <div className="mt-2 pl-5">
                                  <p className="text-sm text-gray-600">{section.desc}</p>
                              </div>
                          )}
                      </div>
                  ))}
              </div>
          </div>
      </div>
  );
};

export default Ingredients;
