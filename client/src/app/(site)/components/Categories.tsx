'use client'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'

const Categories = () => {
	const router = useRouter()

	return (
		<div className="mt-10">
			<h2 className="pl-5 pr-5 text-primary text-[22px] font-semibold font-Lato mb-4">
				Shop by Category
			</h2>
			<div
				className="flex pl-4 space-x-3 overflow-x-auto pb-4 md:grid md:grid-cols-4 lg:grid-cols-5 md:gap-4 no-scrollbar"
				style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
			>
				{categories.map((category, index) => (
					<div
						key={index}
						className={`relative flex flex-col justify-between rounded-[10px] p-2 sm:p-3 md:p-4 cursor-pointer transition-transform hover:scale-105 ${category.bgColor} w-[250px] h-[110px] flex-shrink-0 md:w-auto md:h-36 lg:h-32`}
						onClick={() => router.push(category.link)}
					>
						<div>
							<h3 className="text-sm sm:text-base font-semibold">
								{category.category}
							</h3>
							<p className="text-xs sm:text-sm mt-1">Buy Now →</p>
						</div>

						{/* Only show image if it exists */}
						{category.img && (
							<div className="absolute bottom-0 right-0 w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-32 lg:w-32 lg:h-32">
								<Image
									src={category.img}
									alt={category.category}
									fill
									className="object-contain object-right max-w-full"
									loading="lazy"
								/>
							</div>
						)}
					</div>
				))}
			</div>
		</div>
	)
}

const categories = [
	{ img: '/images/skincare1.png', category: 'Skin Care', link: '/category/Skin Care', bgColor: 'bg-[#FFEDD5]' },
	{ img: '/images/haircare1.png', category: 'Hair Care', link: '/category/Hair Care', bgColor: 'bg-[#D1FADF]' },
	{ img: '/images/facecare1.png', category: 'Face Care', link: '/category/Face Care', bgColor: 'bg-[#F3E8FF]' },
	{ img: '/images/herbs1.png', category: 'Herbs', link: '/category/Herbs', bgColor: 'bg-[#D7F4F2]' },
	{ category: 'Show All', link: '/category/All Products', bgColor: 'bg-[#FFDADA]' }, 
]

export default Categories
