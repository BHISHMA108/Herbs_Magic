import React from 'react';
import Image from 'next/image';
import pic from '../../../public/images/category-image.png';

interface CategoryCircleProp {
  category: {
    category: string,
    img: string,
    link: string
  }
  isSelected: boolean
  onClick: (category:any) => void
}


const CategoryCircle: React.FC<CategoryCircleProp> = ({ category, isSelected, onClick }) => {
  const circleColor = isSelected ? 'bg-purple-500' : 'bg-orange-400';
  const textColor = isSelected ? 'text-green-500' : 'text-black';
  return (
    <div className='px-2'> 
      <div className='w-20 overflow-hidden text-center' onClick={() => onClick(category)}>
          <div className={`${isSelected ? 'border-[3px]' : ''} w-[70px] h-[70px] border-solid border-[2px] border-[#24423A] rounded-full flex items-center justify-center p-1`}>
            <Image width={8} height={8} src={category.img} unoptimized alt='' className={`w-[80%] h-auto`}/>
          </div>
          <h1 className={`${textColor} ${isSelected ? 'font-bold line-clamp-2' : ''} uppercase line-clamp-1 overflow-hidden`}>{category.category}</h1> 
        </div>
    </div> 
    // <div className='cursor-pointer mx-2 text-center' onClick={() => onClick(category)}>
    //   <div className={`rounded-full ${circleColor} mb-2 relative overflow-hidden`}>
    //     <Image src={pic} layout="fill" className="rounded-full"  alt='' /> {/* object-contain */}
    //   </div>
    //   <span className={`${textColor} ${isSelected ? 'font-bold' : ''}`}>{category}</span>
    // </div>
  );
};

export default CategoryCircle;