"use client";

import { useAppDispatch } from "../redux/hooks";
import { RxCross1 } from "react-icons/rx";
import { removeFromCart } from "../redux/features/cartSlice";

interface propsType {
  id: number;
  img: string;
  name: string;
  price: string;
  quantity: number;
}

const CartProduct: React.FC<propsType> = ({
  id,
  img,
  name,
  price,
  quantity,
}) => {

  const dispatch = useAppDispatch();

  return (
    <div className="flex justify-between items-start gap-2 sm:gap-3 pb-2 sm:pb-3">

      <div className="flex items-start gap-2 sm:gap-3 flex-1">
        <img className="h-16 sm:h-20 w-14 sm:w-16 object-cover rounded" src={img} alt={name} />

        <div className="space-y-1 flex-1 min-w-0">
          <h3 className="font-medium text-xs sm:text-sm truncate">{name}</h3>

          <p className="text-gray-600 text-xs sm:text-sm">
            {quantity} x ${price}.00
          </p>
        </div>
      </div>

      <RxCross1
        className="cursor-pointer text-lg sm:text-xl hover:text-red-600 transition-colors flex-shrink-0"
        onClick={() => dispatch(removeFromCart(id))}
      />

    </div>
  );
};

export default CartProduct;