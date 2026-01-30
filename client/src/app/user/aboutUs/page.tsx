import Image from "next/image";
import React from "react";

const Page = () => {
  const headingClass =
    "text-[#000000] text-center text-[24px] non-italic font-Lato font-semibold leading-[27.615px] tracking-[1.43px] uppercase md:mt-10";
  const contentClass =
    "text-[#24423A] text-center text-[18px] non-italic font-Lato font-normal leading-[27.615px] tracking-[0.44px] p-[24px] ";
    
  return (
    <div className="flex flex-col">
      <h1 className="font-Lato font-semibold md:text-[40px] mt-10 text-[#24423A] sm:text-[30px] ml-0">ABOUT US</h1>
      <h3 className="font-Lato font-regular text-[14px] text-[#7E7E7E]">Know more about us</h3>
      <div className="flex flex-col items-center justify-center md:bg-white md:w-[95%] md:h-[auto] md:py-10">
        <p className="text-[#1A3206] text-center text-[18px] non-italic font-regular leading-[27.615px] tracking-[1.43px] uppercase p-[15px] md:font-['Luxurious_Roman'] md:text-[18px] md:w-[490px] md:font-[500] md:tracking-[1.95px]">
          &apos;&apos; Nature&apos;s wisdom, delivered through pure and potent
          plant power &apos;&apos;
        </p>

        <p className={headingClass}>our story</p>
            <p className={contentClass}>
              Herbs Magic is a natural and ayurvedic beauty products brand that
              provides its consumers with the best of nature&lsquo;s offerings - natural,
              plant-based, nourishing, and affordable beauty products.
            </p>
        <Image
          src={"/images/about-us-leaves.png"}
          alt="leaves"
          width={300}
          height={300}
          quality={100}
          className="md:w-[450px] md:h-[450px]"
        />

      </div>

            <div className="flex flex-col items-center justify-center sm:mt-[-3px]">
            <p className={headingClass}>our founding</p>
            <p className={contentClass}>
              When we observed that there is lack of awareness about Ayurveda, we
              started with Blogging. It helped us to create awareness in society and
              educate people about the different benefits of plants with proper
              scientific reasons.
            </p>
              <Image
                src={"/images/about-us-tree.svg"}
                alt="tree"
                width={200}
                height={200}
              />
            </div>

      <div className="flex flex-col items-center justify-center md:bg-white md:w-[95%] md:h-[auto] md:py-10">
            <div className="flex flex-col items-center justify-center">
             
            <p className={headingClass}>our mission</p>
            <p className={contentClass}>
              Our mission is to provide chemical-free, cruelty-free, natural, and
              ayurvedic beauty products handcrafted using ethically sourced
              ingredients from different parts of India.
            </p>
            <Image
                src={"/images/about-us-target.svg"}
                alt="tree"
                width={200}
                height={200}
              />
            </div>
            
          </div>

            
           


          <div className="text-center md:p-10">
            <div className="flex flex-col items-center justify-center hidden md:flex">
              
            
            <p className={headingClass}>our inspiration</p>
            <p className={contentClass}>
              Further when we observed the market of body care, we concluded that the
              existing products are full of chemicals, artificial colors and
              preservatives which are mostly Harmful & Carcinogenic to humans. This
              inspired us to come up with Brand Herbs Magic - to deliver Completely
              Herbal and Ayurvedic products to the market.
            </p>
            <Image
                src={"/images/about-us-tree2.svg"}
                alt="tree"
                width={200}
                height={200}
              />
            
        </div>
            
          </div>

        
     

        <div className="text-center">
          <div className="flex flex-col items-center justify-center">
          
          <p className={headingClass}>our commitment</p>
          <p className={contentClass}>
            Herbs Magic is committed to harnessing ancient Ayurvedic traditions and
            revealing your natural glow with our all-natural, ethically sourced
            ingredients. Experience the transformative power of plants with Herbs
            Magic.
          </p>
          <Image
              src={"/images/about-us-heart.svg"}
              alt="tree"
              width={200}
              height={200}
            />
            </div>
        </div>
      </div>
    
  );
};

export default Page;