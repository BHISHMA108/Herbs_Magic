import { Producttype } from '@/types/types'
import React from 'react'
import { AiOutlineClose } from 'react-icons/ai'
import { IoIosArrowDown } from 'react-icons/io'
import parse from 'html-react-parser'

interface ProductDetailsProps {
  product: Producttype
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  return (
    <div className="text-[#24423A] rounded-[10px] bg-[#FFFFFF] p-2 flex flex-col gap-3" id="product-details">
      {/* Product Description */}
      <div className="flex flex-col gap-2">
  {typeof product.description === 'string' ? (
    <div
      className="text-justify text-[14px] font-regular font-Lato text-gray-700 line-clamp-4"
      dangerouslySetInnerHTML={{ __html: product.description }}
    />
  ) : (
    <div className="text-justify text-[14px] font-regular font-Lato text-gray-700 line-clamp-4">
      {product.description}
    </div>
  )}
</div>


      {/* Features Section */}
      <div className="flex flex-col md:flex-row">
        <div className="grid grid-cols-3 gap-4 container">
          {/* Material Type */}
          {product.materialTypeFree.map((m: string, index: number) => (
            <div key={index} className="flex items-center mb-1 text-[14px] font-regular font-Lato">
              <div className="tick">✔ </div>
              <div className="ml-2">{m}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductDetails