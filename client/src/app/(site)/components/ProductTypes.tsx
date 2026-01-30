'use client'
import Image from "next/image";
import acne from "../../../../public/images/acne.png";
import hairfall from "../../../../public/images/hairfall.png";
import dandruff from "../../../../public/images/dandruff.png";
import dullness from "../../../../public/images/dullness.png";
import brightning from "../../../../public/images/brightness.png";
import sunprotection from "../../../../public/images/sunProtection.png";
import antiaging from "../../../../public/images/antiAgeing.png";
import darkspots from "../../../../public/images/darkSpots.png";
import { useRouter } from "next/navigation";

const ProductTypes = () => {
  const router = useRouter();
  return (
    <div className="my-10">
      <div className="pl-5 pr-5 text-primary text-[24px] font-semibold font-Lato mb-6">
        Shop by your Problem
      </div>
      <div className="flex md:space-x-10 space-x-2 overflow-x-scroll scrollbar-hide px-4"   style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {/* Product Categories */}
        {[
          { src: acne, label: "Acne Control", path: "/category2/Acne control" },
          { src: hairfall, label: "Hair Fall", path: "/category2/Hair fall" },
          { src: dullness, label: "Dullness", path: "/category2/Dullness" },
          { src: dandruff, label: "Dandruff", path: "/category2/Dandruff" },
          { src: brightning, label: "Brightening", path: "/category2/Brightning" },
          { src: sunprotection, label: "Sun Protection", path: "/category2/Sun protection" },
          { src: antiaging, label: "Anti Ageing", path: "/category2/Anti ageing" },
          { src: darkspots, label: "Dark Spots", path: "/category2/Dark spots" },
        ].map((item, index) => (
          <div
            key={index}
            className="cursor-pointer flex flex-col items-center"
            onClick={() => router.push(item.path)}
          >
            <div className="flex items-center justify-center md:w-40 md:h-40 w-40 h-40">
              <Image
                width={140}
                height={140}
                src={item.src}
                alt={item.label}
                className="object-contain md:w-[180px] md:h-[180px]"
                unoptimized
              />
            </div>
            <h1 className="text-center mt-2 text-sm font-medium">{item.label}</h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductTypes;
