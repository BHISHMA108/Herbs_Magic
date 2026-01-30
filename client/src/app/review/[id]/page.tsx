'use client'
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import { useQuery } from "react-query";
import axios from "axios";
import { Producttype, ReviewProductType } from "@/types/types";
import Reviews from "./components/Reviews";
const Page = () => {
  const { id } = useParams()
  const {
    data: product,
    isLoading,
    refetch,
    isFetching,
  } = useQuery<Producttype>(
    ["product"],
    async () => {
      let res = await axios.get('/api/products/' + id);
      return res.data;
    }, {
    refetchOnMount: true,
    cacheTime: 0
  }
  );

  return (
    <>
      {product &&
        <Reviews id={product.reviews} productId={product._id} avgReview={product.review.averageReview} noOfReviews={product.review.numberOfReviews} refetch={refetch} productImages={product.image[0].imageData} />
      }
    </>
  )
}

export default Page;