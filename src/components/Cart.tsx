

import { useAppSelector } from "../redux/hooks";
import { RxCross1 } from "react-icons/rx";
import CartProduct from "./CartProduct";

const Cart = ({ setShowCart }: any) => {

  const products = useAppSelector((state) => state.cartReducer);

  const getTotal = () => {
    let total = 0;

    products.forEach((item: any) => (
      total = total + item.price * item.quantity
    ));

    return total;
  };

  return (
    <div className="bg-[#00000070] w-full min-h-screen fixed left-0 top-0 z-20 overflow-y-auto pt-16 sm:pt-0"
      >

      <div className="max-w-xs sm:max-w-sm w-full min-h-full bg-white absolute right-0 top-0 p-4 sm:p-6 pt-16 sm:pt-6"
     
      >

        <RxCross1
          className="absolute right-0 top-0 m-3 sm:m-6 text-xl sm:text-2xl cursor-pointer hover:text-pink-500 transition-colors"
          onClick={() => setShowCart(false)}
        />

        <h3 className="pt-4 sm:pt-6 text-base sm:text-lg font-medium text-gray-600 uppercase">
          Your Cart
        </h3>

        <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-2 max-h-96 overflow-y-auto">
          {products?.map((item: any) => (
            <CartProduct
              key={item.id}
              id={item.id}
              img={item.img}
              name={item.name}
              price={item.price}
              quantity={item.quantity}
            />
          ))}
        </div>

        <div className="flex justify-between items-center font-medium text-base sm:text-lg py-3 sm:py-4 border-t mt-3 sm:mt-4">
          <p>Total:</p>
          <p>${getTotal()}.00</p>
        </div>

        <button className="bg-black text-white text-center w-full rounded-3xl py-2 sm:py-3 hover:bg-pink-600 transition-colors mb-3 text-sm sm:text-base">
          View Cart
        </button>

        <button className="bg-black text-white text-center w-full rounded-3xl py-2 sm:py-3 hover:bg-pink-600 transition-colors text-sm sm:text-base">
          Checkout
        </button>

      </div>

    </div>
  );
};

export default Cart;