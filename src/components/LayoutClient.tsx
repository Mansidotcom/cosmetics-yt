"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Cart from "./Cart";

export default function LayoutClient({ children }: any) {

  const [showCart, setShowCart] = useState(false);

  return (
    <>
      <Navbar setShowCart={setShowCart} />

      {showCart && <Cart setShowCart={setShowCart} />}

      {children}

      <Footer />
    </>
  );
}