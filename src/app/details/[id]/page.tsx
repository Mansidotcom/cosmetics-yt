"use client";

import { useParams } from "next/navigation";
import { useMemo } from "react";
import Data from "../../../utils/ProductData";
import Link from "next/link";
import Image from "next/image";
import { AiFillStar, AiOutlineHeart, AiOutlineShoppingCart, AiOutlineStar } from "react-icons/ai";
import { MdCompareArrows } from "react-icons/md";
import { FaFacebookSquare, FaInstagram, FaTwitter } from "react-icons/fa";

interface IProduct {
  id: number;
  img: string;
  name: string;
  price: number;
  category: string[];
  sale: boolean | undefined;
}

export default function DetailPage() {
  const params = useParams();

  const productData = useMemo(() => {
    const id = params.id;
    return Data.filter(
      (item) => item.id.toString() === id
    )[0];
  }, [params.id]);

  return (
    <div className="pt-20 sm:pt-16 md:pt-12 lg:pt-8">
      <div className="bg-gray-100 py-3 sm:py-4">
        <div className="container mx-auto px-4 flex flex-wrap gap-2 sm:gap-3 items-center text-gray-500 text-xs sm:text-sm">
          <Link href="/" className="cursor-pointer hover:text-accent">
            Home
          </Link>

          <div className="w-4 h-[2px] bg-gray-500" />
          <p className="capitalize truncate">{productData?.category[0]}</p>

          <div className="w-4 h-[2px] bg-gray-500" />
          <p className="truncate">{productData?.name}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 pt-6 sm:pt-8 md:pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 lg:gap-16">
          <div className="flex justify-center items-center">
            <Image
              className="w-full h-auto max-h-96 sm:max-h-[500px] md:max-h-[600px] object-cover rounded-lg"
              src={productData?.img}
              width={600}
              height={600}
              alt={productData?.name}
            />
          </div>

          <div className="space-y-4 sm:space-y-6">

            <div className="flex flex-wrap items-center gap-2 hover:text-pink-500">
              <AiFillStar className="text-sm sm:text-base" />
              <AiFillStar className="text-sm sm:text-base" />
              <AiFillStar className="text-sm sm:text-base" />
              <AiFillStar className="text-sm sm:text-base" />
              <AiOutlineStar className="text-sm sm:text-base" />

              <p className="text-gray-500 text-xs sm:text-sm hover:text-accent cursor-pointer ml-1 sm:ml-2">
                (8 customer review)
              </p>
            </div>
            <div className="text-gray-900 space-y-3 sm:space-y-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">{productData?.name}</h2>
              <p className="text-lg sm:text-xl md:text-2xl font-semibold text-accent">${productData?.price}.00</p>
            </div>

            <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <p className="text-gray-600 text-xs sm:text-sm md:text-base font-medium">20 in stock</p>

            <button className="uppercase bg-black py-3 sm:py-4 px-6 sm:px-8 rounded-lg text-white text-xs sm:text-sm font-semibold flex gap-2 items-center hover:bg-pink-600 transition-colors w-full sm:w-auto justify-center sm:justify-start">
              <AiOutlineShoppingCart className="text-base sm:text-lg md:text-xl" />
              Add to cart
            </button>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center uppercase py-4 text-xs sm:text-sm border-t border-gray-300">
            <div className="flex gap-1 items-center cursor-pointer hover:text-pink-600 transition-colors">
              <AiOutlineHeart className="text-base sm:text-lg"/>
              Add to Wish List
            </div>
            <div className="flex gap-1 items-center cursor-pointer hover:text-pink-600 transition-colors">
              <MdCompareArrows className="text-base sm:text-lg"/>
             Compare
            </div>

          </div>
            
            <div className="w-full h-[2px] bg-gray-300" />

<div className="text-sm sm:text-base font-medium">
  <span className="font-semibold">{productData?.name}</span>
</div>

<div className="capitalize text-sm sm:text-base text-gray-700">
  <span className="font-semibold">Category:</span> {productData?.category[0]}
</div>

<div className="flex flex-wrap gap-2 items-center capitalize text-sm sm:text-base">
  <span className="font-semibold">Tags:</span>

  {productData?.category.map((item: any) => (
    <span key={item} className="bg-gray-200 px-2 py-1 rounded text-xs">{item}</span>
  ))}

</div>

<div className="w-full h-[2px] bg-gray-300" />

<div className="flex flex-wrap gap-2 sm:gap-3 items-center pt-4 text-xs sm:text-sm">
  <span className="font-semibold">SHARE:</span>

  <div className="flex gap-2 sm:gap-3 items-center text-base sm:text-lg md:text-xl cursor-pointer">
    <FaFacebookSquare className="hover:text-blue-600 transition-colors" />
    <FaTwitter className="hover:text-blue-400 transition-colors" />
    <FaInstagram className="hover:text-pink-600 transition-colors" />
  </div>
</div>

          </div>

        </div>

      </div>
    </div>
  );
}