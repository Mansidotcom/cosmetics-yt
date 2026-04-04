"use client";

import Link from "next/link";
import { useState } from "react";
import { AiOutlineSearch, AiOutlineShoppingCart } from "react-icons/ai";
import { RxHamburgerMenu, RxCross1 } from "react-icons/rx";
import { useAppSelector } from "../redux/hooks";

const Navbar = ({ setShowCart }: any) => {
  const cartCount = useAppSelector((state) => state.cartReducer.length);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[100] h-16 sm:h-20 bg-white backdrop-blur-md border-b border-white/10 flex items-center shadow-lg px-3 sm:px-6 lg:px-12">
        <div className="w-full flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(true)} className="text-xl sm:text-2xl">
                <RxHamburgerMenu />
              </button>
            </div>
            <Link href="/" className="text-lg sm:text-2xl md:text-4xl font-bold hover:opacity-90 transition-opacity">
              Logo
            </Link>
          </div>

          <ul className="hidden md:flex items-center gap-6 lg:gap-10 list-none font-medium text-sm lg:text-base">

            <li className="navlink hover:text-pink-500 transition-colors">
              <Link href="/">Home</Link>
            </li>

            <li className="navlink hover:text-pink-500 transition-colors">
              <Link href="/shop">Shop</Link>
            </li>

            <li className="navlink hover:text-pink-500 transition-colors">
              <Link href="/blog">Blog</Link>
            </li>

            <li className="navlink hover:text-pink-500 transition-colors">
              <Link href="/pages">Pages</Link>
            </li>

            <li className="navlink hover:text-pink-500 transition-colors">
              <Link href="/contact">Contact</Link>
            </li>

          </ul>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="relative cursor-pointer text-xl sm:text-2xl md:text-3xl" onClick={() => setShowCart(true)}>
              <AiOutlineShoppingCart />
              <div className="absolute top-[-8px] right-[-10px] bg-red-600 w-5 h-5 rounded-full text-white text-[11px] sm:text-[12px] grid place-content-center font-bold">
                {cartCount}
              </div>
            </div>
            <AiOutlineSearch className="text-xl sm:text-2xl md:text-3xl" />
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm md:hidden" onClick={() => setIsMenuOpen(false)}>
          <div className="absolute top-0 right-0 h-full w-72 bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold">Menu</h2>
              <button onClick={() => setIsMenuOpen(false)} className="text-2xl">
                <RxCross1 />
              </button>
            </div>
            <ul className="space-y-4 text-base font-medium">
              <li className="hover:text-pink-500" onClick={() => setIsMenuOpen(false)}><Link href="/">Home</Link></li>
              <li className="hover:text-pink-500" onClick={() => setIsMenuOpen(false)}><Link href="/shop">Shop</Link></li>
              <li className="hover:text-pink-500" onClick={() => setIsMenuOpen(false)}><Link href="/blog">Blog</Link></li>
              <li className="hover:text-pink-500" onClick={() => setIsMenuOpen(false)}><Link href="/pages">Pages</Link></li>
              <li className="hover:text-pink-500" onClick={() => setIsMenuOpen(false)}><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;