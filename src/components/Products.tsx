"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { AiOutlineHeart, AiOutlineShoppingCart,AiFillStar, AiOutlineStar } from "react-icons/ai";
import { useAppDispatch } from "../redux/hooks";
import { addToCart } from "../redux/features/cartSlice";

export interface IProducts {
    id: number;
    img: string;
    name: string;
    price: number;
    sale: boolean | undefined;
}

export default function Products({ id, img, name, price, sale }: IProducts) {

    const router = useRouter()
    const dispatch = useAppDispatch();

    const rating = Math.floor(Math.random() * 6); // random once

    const getRating = () => {

        switch (rating){
            case 0:
                return(
                    <div className="flex justify-center hover:text-pink-500 pt-4 pb-2">
                        <AiOutlineStar/>
                        <AiOutlineStar/>
                        <AiOutlineStar/>
                        <AiOutlineStar/>
                        <AiOutlineStar/>
                    </div>
                );

            case 1:
                return(
                    <div className="flex justify-center hover:text-pink-500 pt-4 pb-2">
                        <AiFillStar/>
                        <AiOutlineStar/>
                        <AiOutlineStar/>
                        <AiOutlineStar/>
                        <AiOutlineStar/>
                    </div>
                );

            case 2:
                return(
                    <div className="flex justify-center hover:text-pink-500 pt-4 pb-2">
                        <AiFillStar/>
                        <AiFillStar/>
                        <AiOutlineStar/>
                        <AiOutlineStar/>
                        <AiOutlineStar/>
                    </div>
                );

            case 3:
                return(
                    <div className="flex justify-center hover:text-pink-500 pt-4 pb-2">
                        <AiFillStar/>
                        <AiFillStar/>
                        <AiFillStar/>
                        <AiOutlineStar/>
                        <AiOutlineStar/>
                    </div>
                );

            case 4:
                return(
                    <div className="flex justify-center hover:text-pink-500 pt-4 pb-2">
                        <AiFillStar/>
                        <AiFillStar/>
                        <AiFillStar/>
                        <AiFillStar/>
                        <AiOutlineStar/>
                    </div>
                );

            case 5:
                return(
                    <div className="flex justify-center text-pink-500 pt-4 pb-2">
                        <AiFillStar/>
                        <AiFillStar/>
                        <AiFillStar/>
                        <AiFillStar/>
                        <AiFillStar/>
                    </div>
                );

            default:
                return <div></div>;
        }
    };

    const addProductToCart = (e: React.MouseEvent) => {
          e.stopPropagation()
         const payload = { 
            id,
             name,
              img, 
              price,
             quantity: 1 
            
            };

            dispatch(addToCart(payload));
};

    return (
        <div className="group cursor-pointer" onClick={() => router.push(`/details/${id}`)}>
            <div className="relative">
                <Image
                    className="w-full"
                    width={1000}
                    height={1142}
                    src={img}
                    alt={name}
                />

                {sale && (
                    <div className="bg-red-600 inline-block absolute top-0 left-0 text-xs sm:text-sm text-white rounded-md px-2 py-1 m-2 sm:m-3 md:m-4 font-semibold">
                        SALE!
                    </div>
                )}

                <div className="absolute top-0 left-0 w-full h-full bg-[#00000050] opacity-0 transition-opacity duration-500 group-hover:opacity-100 cursor-pointer">

                    <div className="absolute bottom-0 mb-3 sm:mb-4 left-1/2 transform -translate-x-1/2 flex gap-2">

                        <div className="bg-white w-10 h-10 sm:w-12 sm:h-12 text-lg sm:text-2xl grid place-items-center hover:bg-pink-500 hover:text-white transition-colors">
                            <AiOutlineHeart />
                        </div>

                        <div className="bg-white w-10 h-10 sm:w-12 sm:h-12 text-lg sm:text-2xl grid place-items-center hover:bg-pink-500 hover:text-white transition-colors"
                        onClick={addProductToCart}
                        >
                            <AiOutlineShoppingCart />
                        </div>

                    </div>

                </div>
            </div>

            {getRating()}

            <h2 className="font-medium pb-2 sm:pb-3 hover:text-pink-500 text-sm sm:text-base transition-colors line-clamp-2">{name}</h2>
            <p className="text-gray-600 font-medium text-sm sm:text-base">${price}.00</p>

            <div className="block md:hidden mt-2 text-xs text-gray-500">Tap product for details</div>

        </div>
    );
}