import React, { useEffect, useState } from 'react';
import { IoIosStar, IoIosStarOutline } from 'react-icons/io';
import { FaPlus, FaMinus } from 'react-icons/fa';
import AddToCartButton from '@/components/AddToCartButton';
import LikeButton from '@/components/LikeButton';
import ShareButton from '@/components/ShareButton';
import { Producttype } from '@/types/types';
// Assuming ProductDetails might be used elsewhere, keeping import if needed
// import ProductDetails from '../components/ProductDetails';
import { toast } from 'react-toastify'; // Keep if used by child components

interface ImageSliderProps {
  images: string[]; // Keeping this prop as it was in your original code
  product: Producttype;
}

interface Section {
  id: number;
  title: string;
  content: string | React.ReactNode;
}

const ImageSlider: React.FC<ImageSliderProps> = ({ images = [], product }) => {
  const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
  const [qtyCounter, setQtyCounter] = useState(1);
  const [expandedSectionId, setExpandedSectionId] = useState<number | null>(null);
  // Using optional chaining and default value as in your original code
  const productImages: any = product?.image?.[0]?.imageData || [];
  const [isDescExpanded, setIsDescExpanded] = useState(false);


  useEffect(() => {
    // Using effect logic exactly as in your original code
    if (productImages.length > 0) {
      setSelectedImage(productImages[0]);
    }
    // Added handling for when productImages might become empty later
    else {
       setSelectedImage(undefined);
    }
  }, [productImages]); // Dependency array as in your original code

  // Using handlers exactly as in your original code
  const handleDecreaseQty = () => {
    if (qtyCounter > 1) setQtyCounter(qtyCounter - 1);
  };

  const handleIncreaseQty = () => setQtyCounter(qtyCounter + 1);

  const toggleDescription = () => setIsDescExpanded(!isDescExpanded);

  const toggleSection = (id: number) => {
    setExpandedSectionId(expandedSectionId === id ? null : id);
  };

  // Using section data structure and content derivation as in your original code
  const sections: Section[] = [
    { id: 1, title: 'Features', content: product.specialFeatures?.replace(/•/g, "").trim() },
    { id: 2, title: 'Product Benefit', content: product.productBenefits?.replace(/•/g, "").trim() },
    { id: 3, title: 'Ideal for', content: `${product.skinType}, ${product.genderTarget}` },
    { id: 4, title: 'How to Use', content: product.directions?.replace(/•/g, "").trim() },
  ];

  // --- START: Added Price Calculation ---
  const sellingPrice = product.sellingPrice;
  const mrpPrice = product.mrpPrice;
  let discount = 0;
  let savedAmount = 0;

  if (mrpPrice && sellingPrice && mrpPrice > sellingPrice) {
    discount = Math.round(((mrpPrice - sellingPrice) / mrpPrice) * 100);
    savedAmount = mrpPrice - sellingPrice;
  }
  // --- END: Added Price Calculation ---


  // Using return structure exactly as in your original code
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6">
      {/* Left Column: Image Section - Unchanged */}
      <div className="flex flex-col md:flex-row">
        {/* Mobile Image Slider */}
        <div className="block md:hidden w-full">
          <div className="flex overflow-x-auto gap-2 scrollbar-hide snap-x snap-mandatory">
            {productImages.map((image: string, index: number) => (
              <div key={index} className="snap-center flex-shrink-0 w-full flex justify-center items-center">
                <img
                  src={image}
                  alt={`Slide ${index}`}
                  className="w-full h-[300px] object-contain rounded-lg cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Image Section */}
        <div className="hidden md:flex md:flex-row w-full">
          <div className="flex md:flex-col gap-2 md:gap-4">
            {productImages.map((image: string, index: number) => (
              <img
                key={index}
                src={image}
                alt={`Thumbnail ${index}`}
                onClick={() => setSelectedImage(image)}
                className="cursor-pointer h-[80px] w-[80px] md:h-[100px] md:w-[100px] object-cover rounded-md"
              />
            ))}
          </div>
          <div className="ml-4 rounded-lg w-full">
            <img
              src={selectedImage || ""}
              alt="Selected Product"
              className="w-full h-[400px] md:h-[600px] object-contain rounded-lg"
            />
          </div>
        </div>

        <div className="flex gap-4 justify-end mt-4 md:mt-0">
          <LikeButton id={product._id} productID={product.productID} />
          <ShareButton
            title={product.productName}
            url={typeof window !== 'undefined' ? window.location.href : ''}
          />
        </div>
      </div>

      {/* Right Column: Product Details - Unchanged except for adding price section */}
      <div className="flex flex-col px-2 md:px-10 space-y-4">
        {/* Unchanged */}
        <h1 className="text-2xl font-semibold text-[#0E332B]">{product.productName}</h1>
        {/* Added optional chaining for safety, but kept original style */}
        <span className="text-gray-600 text-md">{product.productDomain?.name}</span>

        {/* Ratings & Reviews - Unchanged */}
        <div className="flex items-center gap-2">
          {[...Array(5)].map((_, index) =>
            index < Math.floor(product.review?.averageReview || 0) ? (
              <IoIosStar key={index} size={20} color="#faaf00" />
            ) : (
              <IoIosStarOutline key={index} size={20} color="#faaf00" />
            )
          )}
           {/* Added optional chaining for safety, but kept original style */}
          <span className="text-[14px] text-gray-600">{product.review?.numberOfReviews || 0} Reviews</span>
        </div>

        {/* Product Description */}
        <div className="text-gray-700 leading-relaxed relative">
          <div
            className={`overflow-hidden transition-all duration-300 ${isDescExpanded ? '' : 'line-clamp-4'}`}
            dangerouslySetInnerHTML={{ __html: product.description?.replace(/•/g, "").trim() || '' }}
          />
          {product.description && product.description.length > 0 && (
            <button
              className="mt-2 text-blue-600 hover:underline text-sm"
              onClick={toggleDescription}
            >
              {isDescExpanded ? 'Read Less' : 'Read More'}
            </button>
          )}
        </div>

        {/* --- START: Added Price Section --- */}
        {/* Using minimal styling, mainly relying on the parent space-y-4 */}
        {/* You can adapt the styling here based on the example you liked previously if needed */}
        <div className="space-y-1 text-sm"> {/* Added a wrapper for spacing */}
        Price
            <div>
            

              {/* Original Price (MRP) */}
              {mrpPrice && mrpPrice > sellingPrice && (
                    // Smaller, greyed out, line-through
                    <div className="text-sm ">
                        MRP    
                        <span className='text-gray-500 pl-2 line-through'>₹{mrpPrice.toLocaleString()}</span>
                    </div>
                )}
                </div>
                <div>
               {/* Use baseline align for prices */}
                {/* Selling Price */}
                {sellingPrice !== undefined && sellingPrice !== null && (
                    // Kept size relatively prominent but can be adjusted
                    <span className="text-xl font-semibold text-primary">
                        ₹{sellingPrice.toLocaleString()}
                    </span>
                )}
                </div>

            
             {/* Discount / You Save */}
            {discount > 0 && savedAmount > 0 && (
                <div className="flex items-center">
                     {/* Green color for savings, smaller text */}
                     <span className="text-sm text-green-600 font-medium">
                        You Save ₹{savedAmount.toLocaleString()} ({discount}%)
                    </span>
                </div>
            )}
        </div>
        {/* --- END: Added Price Section --- */}

        {/* Quantity Selector and Add to Cart - Unchanged */}
        <div className="flex items-center gap-4">
          <button onClick={handleDecreaseQty} className="p-2 bg-gray-200 rounded-full">
            <FaMinus size={14} />
          </button>
          <span className="text-lg">{qtyCounter}</span>
          <button onClick={handleIncreaseQty} className="p-2 bg-gray-200 rounded-full">
            <FaPlus size={14} />
          </button>
          <AddToCartButton
            id={product._id}
            productID={product.productID}
            qtyCounter={qtyCounter}
            className="flex-grow px-4 py-3 bg-primary text-white text-center rounded-sm"
          />
        </div>

        {/* Collapsible Sections - Unchanged */}
        <div className="space-y-4 mt-4">
          {sections.map((section) => (
             // Added basic check if content exists before rendering section
             section.content && (
                <div
                    key={section.id}
                    className="w-full border-b pb-2 cursor-pointer"
                    onClick={() => toggleSection(section.id)}
                >
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-medium">{section.title}</h3>
                        <button className="p-1">
                        {expandedSectionId === section.id ? <FaMinus size={16} /> : <FaPlus size={16} />}
                        </button>
                    </div>
                    {expandedSectionId === section.id && (
                        <div className="mt-2 text-gray-600">
                        {typeof section.content === "string" ? (
                            // Use pre-line to respect potential newlines from data
                            <div
                                    className="text-sm prose max-w-none"
                                    dangerouslySetInnerHTML={{ __html: section.content }}
                                />
                        ) : (
                            section.content
                        )}
                        </div>
                    )}
                </div>
             )
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;
