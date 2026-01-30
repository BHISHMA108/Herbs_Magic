"use client";
import Modal from "@/components/Modal";
import { adminProducttype } from "@/types/types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import StockIn from "./StockIn";
import StockOut from "./StockOut";
import axios from "axios";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
interface PropductProps {
  product: adminProducttype & {
    mrp?: number;
    mrpPrice?: number;
    sellingPrice?: number;
    offerPrice?: number;
  };
  refetch: () => void;
}

const Product: React.FC<PropductProps> = ({ product, refetch }) => {
  const [isStockInActive, setIsStockInActive] = React.useState(false);
  const [isStockOutActive, setIsStockOutActive] = React.useState(false);
  const [isDeleteActive, setIsDeleteActive] = React.useState(false);
  // const [productData, setProductData] = React.useState()
  console.log("product", product);

  const router = useRouter();
  const { user } = useSelector((state: any) => state.auth);

  //checking sakshi
  React.useEffect(() => {
    console.log("PRODUCT DEBUG", product);
  }, []);

  const handleDelete = async () => {
    try {
      const response = await axios.delete("/api/product", {
        headers: {
          Authorization: `Bearer ${user}`,
        },
        data: {
          _id: product._id,
        },
      });
      toast.success(response.data.message);
      setIsDeleteActive(false);
      refetch();
    } catch (error) {
      toast.error("Something went wrong");
      setIsDeleteActive(false);
    }
  };

  const handleDuplicate = async () => {
    try {
      const filteredProductData = product;
      delete filteredProductData._id;
      delete filteredProductData.count;
      console.log("filtered product", filteredProductData);

      const response = await axios.post("/api/products", filteredProductData, {
        headers: {
          Authorization: `Bearer ${user}`,
        },
      });
      toast.success(response.data.message);
      refetch();
    } catch (error) {
      toast.error("Something went wrong");
    }
  };
  console.log("SELLING PRICE CHECK", product.sellingPrice);

  return (
    <div className="min-w-[350px] justify-between max-w-full flex flex-col gap-2 py-2 px-2  rounded-xl bg-white shadow-lg border-[1px] border-gray-300 ">
      <div className="w-full relative h-[300px]">
        <Image
          src={product.image.imageData || "/images/sample-product-image.png"}
          fill
          className="object-contain"
          alt="product"
        />
      </div>
      <div className="flex gap-1 justify-between">
        <div className="w-[100px] break-words">{product.productID}</div>
        <div className="flex gap-3 h-min ">
          <div>Count: </div>
          <div className="flex items-center justify-center bg-primary rounded-full p-1">
            <FaMinus color="#fff" onClick={() => setIsStockOutActive(true)} />
          </div>
          <p>{product.count?.count || 0}</p>
          <div className="flex items-center justify-center bg-primary rounded-full p-1">
            <FaPlus color="#fff" onClick={() => setIsStockInActive(true)} />
          </div>
        </div>
      </div>
      <div className="w-full">{product.productName}</div>
      <div> Domain : {product.productDomain.name}</div>
      <div>MRP : ₹{product.mrpPrice || product.mrpPrice || 0}</div>
      <div>
        Selling Price : ₹{product.sellingPrice || product.offerPrice || 0}
      </div>

      <div> Type : {product.productType.name}</div>
      <div className="flex items-center gap-4 justify-between">
        <button
          className="bg-primary w-full text-white rounded-lg py-1"
          onClick={() =>
            router.push(`/admin/updateProduct/${product.productID}`)
          }
        >
          Edit
        </button>
        <button
          className="bg-primary w-full text-white rounded-lg py-1"
          onClick={handleDuplicate}
        >
          Duplicate
        </button>
        <button
          className=" text-white w-full bg-black rounded-lg py-1"
          onClick={() => setIsDeleteActive(true)}
        >
          Delete
        </button>
      </div>

      <Modal
        isOpen={isStockInActive}
        onChange={() => setIsStockInActive(false)}
      >
        <StockIn
          product={product}
          toggle={() => setIsStockInActive(false)}
          refetch={refetch}
        />
      </Modal>
      <Modal
        isOpen={isStockOutActive}
        onChange={() => setIsStockOutActive(false)}
      >
        <StockOut
          product={product}
          toggle={() => setIsStockOutActive(false)}
          refetch={refetch}
        />
      </Modal>
      <Modal isOpen={isDeleteActive} onChange={() => setIsDeleteActive(false)}>
        <div className="flex flex-col gap-2">
          <div className="text-[28px] text-primary font-semibold">
            {" "}
            DELETE PRODUCT
          </div>
          <div>{product.productName}</div>
          <div className="mt-3">Are you sure to delete the above product?</div>
          <div className="flex justify-between">
            <button
              className="px-7 py-3 bg-primary text-white rounded-md"
              onClick={() => setIsDeleteActive(false)}
            >
              Cancel
            </button>
            <button
              className="px-7 py-3 bg-black text-white rounded-md"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Product;
