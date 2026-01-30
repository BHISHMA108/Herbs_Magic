"use client";
import Image from "next/image";
import { Rating } from "@mui/material";
import AddToCartButton from "@/components/AddToCartButton";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useParams } from "next/navigation";
import { useQuery } from "react-query";
import axios from "axios";
import { IngredientType, BlogItemType, Producttype } from "@/types/types";
import { useRouter } from "next/navigation";
import BestSellers from "@/app/(site)/components/BestSellers";
import { useState } from "react";
import Head from "next/head";  // Importing Head for SEO meta tags

interface AddToCartButtonProps {
  id: string;
  productID: string;
}

const Page = () => {
  const params = useParams();
  const ing = params.ingredient;
  const i = ing.toString();
  var newIng = i.split("%20").join(" ");
  const router = useRouter();
  
  const {
    data: ingredient,
    isLoading: isLoad,
    refetch: ref,
    isFetching: isFetch,
  } = useQuery<IngredientType>(["ingredient"], async () => {
    let res = await axios.get("/api/ingredients/" + ing);
    return res.data.ingredients;
  });

  const {
    data: blogs,
    isLoading,
    refetch,
    isFetching,
  } = useQuery<BlogItemType[], Error>(["blogs"], async () => {
    let res = await axios.get("/api/blogsbyingredient/" + ing);
    return res.data.blogs;
  });
  
  const {
    data: products,
    isLoading: isL,
    refetch: refet,
    isFetching: isFet,
  } = useQuery<Producttype[], Error>(["products"], async () => {
    let res = await axios.get("/api/productbyingredient/" + ing);
    return res.data.products;
  });

  const [likedBlogs, setLikedBlogs] = useState<{ [key: string]: boolean }>({});

  const handleLike = (blogId: string) => {
    setLikedBlogs((prev) => ({
      ...prev,
      [blogId]: !prev[blogId],
    }));
  };

  const getProductCount = () => {
    return products ? products.length : 0;
  };

  const calculateDiscount = (sellingPrice: number): number => {
    const originalPrice = sellingPrice * 1.25;
    return Math.round(((originalPrice - sellingPrice) / originalPrice) * 100);
  };

  // SEO Keywords List (same as you provided)
  const seoKeywords = `
    Herbs Magic turmeric face wash, Herbs Magic aloe vera gel, Herbs Magic neem anti-acne cream, Herbs Magic amla hair oil,
    Herbs Magic ashwagandha body lotion, Herbs Magic sandalwood face pack, Herbs Magic rosewater toner, Herbs Magic hibiscus shampoo,
    Herbs Magic onion hair oil, Herbs Magic tulsi skin serum, Herbs Magic brahmi scalp oil, Herbs Magic bhringraj hair growth oil,
    Herbs Magic tea tree acne spot remover, Herbs Magic saffron face cream, Herbs Magic coconut oil for skin, Herbs Magic multani mitti face pack,
    Herbs Magic licorice fairness gel, Herbs Magic shikakai natural shampoo, Herbs Magic fenugreek hair mask, Herbs Magic almond oil for skin glow,
    Herbs Magic ayurvedic ingredient skincare, Herbs Magic natural oils for hair, Herbs Magic ingredient-based hair care, Herbs Magic organic botanical face products,
    Herbs Magic herbal ingredient cosmetics, Mamaearth aloe vera face wash, Mamaearth onion hair oil, Mamaearth turmeric night cream,
    Beardo neem face scrub for men, Beardo sandalwood aftershave, Beardo amla beard oil, The Man Company tea tree face wash, The Man Company charcoal and turmeric soap,
    The Man Company onion oil for beard, Khadi natural rose water toner, Khadi neem and tulsi shampoo, Khadi aloe vera body gel, Khadi amla & bhringraj hair oil,
    Wow Skin Science apple cider vinegar shampoo, Wow Skin Science onion black seed oil, Wow aloe vera sleeping mask, Indulekha bhringraj oil,
    Forest Essentials turmeric ubtan, Just Herbs amla bhringraj conditioner, Turmeric face cream for glowing skin, Neem face wash for acne control,
    Aloe vera gel for sunburn relief, Amla hair oil for hair fall, Ashwagandha body lotion for stress relief, Sandalwood powder for clear skin,
    Onion oil for hair regrowth, Tulsi skin toner benefits, Bhringraj oil for baldness, Brahmi hair growth oil, Tea tree oil for pimples,
    Saffron face serum for radiance, Coconut oil for dry scalp, Multani mitti face pack for oily skin, Licorice extract for pigmentation,
    Shikakai herbal shampoo for dandruff, Fenugreek hair mask for thickness, Almond oil for glowing skin, Ayurvedic herbs for skincare,
    Herbal oils for healthy hair, Indian herbs for beauty care, Natural remedies for skincare, Shop skincare by ingredient, Shop haircare by herb,
    Best ayurvedic ingredients for hair, Organic herbs for skin problems, Ingredients-based skin solutions
  `;

  return (
    <div className="mb-10 max-w-[1400px] w-full mx-auto px-4">
      {/* SEO Meta Tags */}
      <Head>
        <title>{newIng} - Shop by Ingredient</title>
        <meta name="description" content={`Explore products with ${newIng} and more.`} />
        <meta name="keywords" content={seoKeywords} />
        <meta name="robots" content="index, follow" />
      </Head>

      <div className="mt-10 px-0 md:px-4  mb-4 flex items-center md:items-start md:flex-col flex-row gap-2 md:gap-0">
        <h1 className="text-left uppercase text-[23px] font-[700] text-primary">{newIng}</h1>
        <div className="text-[14px] font-light text-gray-500 flex pt-1 md:pt-0">{getProductCount()} items</div>
      </div>

      {products?.length == 0 && (
        <div className="ml-3">
          <h1>No Products Available for {ing}..!</h1>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-6 max-w-[1400px] mx-auto p-0 md:p-4 pb-10 md:pb-12">
        {products &&
          products.map((product, index) => (
            <div
              key={index}
              className="rounded-xl border border-gray-100 p-2 md:p-4 shadow-md transition-shadow hover:shadow-xl flex flex-col h-[332px] md:h-[400px] max-w-[290px]"
            >
              <div
                className="relative w-full h-[150px] md:h-[200px] mb-3 cursor-pointer"
                onClick={() => router.push(`/${product.productID}`)}
              >
                <Image
                  src={product.image?.[0].imageData?.[0] || "/images/sample-product-image.png"}
                  width={100}
                  height={100}
                  className="object-contain rounded-lg h-full w-full"
                  alt="product"
                />
              </div>

              <div className="flex flex-col flex-grow justify-between">
                <h1
                  className="cursor-pointer text-[14px] font-medium text-gray-900 line-clamp-2 mb-1"
                  onClick={() => router.push(`/${product.productID}`)}
                >
                  {product.productName.slice(0, 40)}
                  {product.productName.length > 35 ? "..." : ""}
                </h1>

                <p className="text-sm text-gray-500 mb-1">{product.category[0] || "Category"}</p>

                <div className="flex items-center gap-1 md:gap-2">
                  <div className="text-[16px] font-bold text-gray-900">₹{product.sellingPrice}</div>
                  <div className="text-[14px] text-gray-500 line-through">₹{Math.round(product.sellingPrice * 1.25)}</div>
                  <div className="text-[14px] text-[#D04646]">
                    Saves {calculateDiscount(product.sellingPrice)}%
                  </div>
                </div>

                <div className="flex mt-2 gap-2">
                  <AddToCartButton id={""} productID={product._id} newVersion={true} />
                </div>
              </div>
            </div>
          ))}
      </div>

      <div className="mt-2 md:mt-5 ">
        <div className="w-full">
          <BestSellers />
        </div>
      </div>

      <div>
        <div className="text-left text-[23px] font-[700] text-primary px-0 md:px-4 mt-6 pt-4">BLOG POSTS</div>

        {blogs?.length == 0 ? (
          <div className="mt-5 ml-3">
            <h1>No Blogs Available for {newIng}..!</h1>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 mt-4 md:mt-10 gap-2 md:gap-x-5 max-w-[1440px] m-auto px-0 lg:px-4">
           {blogs?.map((blog, index) => {

              const date = new Date(blog.date);
              const formattedDate = `${date.toLocaleString("default", { month: "long" })} ${date.getDate()}, ${date.getFullYear()}`;

              return (
                <div
                  key={blog._id}
                  className="flex bg-transparent rounded-lg mt-5 overflow-hidden border-b min-h-[110px] shadow-lg transition-shadow hover:shadow-xl"
                >
                  <div className="relative aspect-[16/9] rounded-[10px] w-[140px] h-auto overflow-hidden flex-shrink-0 ">
                  <Image
  className="absolute inset-0 w-full h-full object-cover text-transparent p-1 rounded-lg hover:cursor-pointer"
  src={blog.banner || "/default-banner.jpg"}
  layout="fill"
  alt="image"
  onClick={() => router.push("/blogs/" + blog._id)}
/>

                  </div>

                  <div className="p-2 md:p-4 w-full flex flex-col justify-between">
                    <div>
                      <h1 className="text-[14px] m-0 opacity-60 line-clamp-1">{formattedDate}</h1>
                      <h1
                        className="text-[#24423A] text-[16px] font-[700] cursor-pointer overflow-hidden line-clamp-2"
                        onClick={() => router.push("/blogs/" + blog._id)}
                      >
                        {blog.title}
                      </h1>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="line-clamp-1 flex-grow ">{blog.keywords}</div>
                      <div className="flex-shrink-0 ml-2">
                        <button onClick={() => handleLike(blog._id)}>
                          {likedBlogs[blog._id] ? (
                            <FaHeart className="w-full h-4 text-[red] transition-all duration-300" />
                          ) : (
                            <FaRegHeart className="w-full h-4 transition-all duration-300" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
