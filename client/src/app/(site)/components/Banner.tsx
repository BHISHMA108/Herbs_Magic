'use client'

import React, { useState } from 'react'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import pic1 from '../../../../public/images/6_compress20.jpg'
import pic2 from '../../../../public/images/Desktop - 10_compress40.jpg'
import pic3 from '../../../../public/images/Frame 7_compress77.jpg'
import pic4 from '../../../../public/images/banner-perfume-new.png'

// Carousel responsive settings
const responsive = {
	superLargeDesktop: {
		breakpoint: { max: 4000, min: 3000 },
		items: 1,
	},
	desktop: {
		breakpoint: { max: 3000, min: 1024 },
		items: 1,
	},
	tablet: {
		breakpoint: { max: 1024, min: 464 },
		items: 1,
	},
	mobile: {
		breakpoint: { max: 464, min: 0 },
		items: 1,
	},
}

const Banner: React.FC = () => {
	const [activeSlide, setActiveSlide] = useState<number>(0)
	const router = useRouter()

	// Carousel slides data
	const slides = [
		{ imgUrl: pic1, coupon: '' },
		{ imgUrl: pic2, coupon: '' },
		{ imgUrl: pic3, coupon: '' },
		{ imgUrl: pic4, coupon: 'RAKSHA10' },
	]

	// Handle slide change
	const handleSlideChange = (currentSlide: number) => {
		setActiveSlide(currentSlide)
	}

	return (
		<div className="flex flex-col items-center justify-center">
			{/* Carousel Section */}
			<div className="relative w-full md:w-[100%] text-center">
				<Carousel
					ssr={true}
					deviceType="desktop,tablet,mobile"
					removeArrowOnDeviceType={['tablet', 'mobile']}
					autoPlay={true}
					infinite={true}
					autoPlaySpeed={3900}
					afterChange={(previousSlide, { currentSlide }) => {
						handleSlideChange(currentSlide)
					}}
					responsive={responsive}
					showDots={false} // Disable default dots
				>
					{slides.map((slide, index) => (
						<Image
							key={index}
							src={slide.imgUrl}
							alt="Carousel Slide"
							className="w-full object-cover cursor-pointer"
							onClick={() => router.push(`/coupons/${slide.coupon}`)}
							loading="lazy"
							placeholder="blur"
						/>
					))}
				</Carousel>
			</div>

		
		</div>
	)
}

export default Banner
