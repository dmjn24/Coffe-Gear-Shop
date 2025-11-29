"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useMainCategories } from "@/hooks/useCategories";
import NavItem from "@/components/navbar/NavItem";
import { FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";
import { GiCoffeeBeans } from "react-icons/gi";

import { useAppSelector } from "@/redux/hooks";

import WishlistModal from "@/components/modals/WishlistModal";
import CartModal from "../modals/CartModal";
import CustomerModal from "@/components/modals/CustomerModal";
import CheckoutModal from "@/components/modals/CheckoutModal";

const Navbar: React.FC = () => {
  const { data: categories, isLoading, error } = useMainCategories();

  const wishlistCount = useAppSelector((state) => state.wishlist.items.length);
  const cartItems = useAppSelector((state) => state.cart.items);

  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [customerOpen, setCustomerOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const cartCounter = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold text-gray-800 hover:text-gray-900 inline-flex"
        >
          <GiCoffeeBeans className="mt-1 mr-1" />
          CafeGear
        </Link>

        <div className="hidden lg:flex">
          {isLoading ? (
            <span className="text-gray-500">Loading...</span>
          ) : error ? (
            <span className="text-red-500">Error loading categories</span>
          ) : (
            categories
              ?.slice(0, 4)
              .map((cat) => <NavItem key={cat.id} category={cat} />)
          )}
        </div>

        <div className="flex items-center space-x-6 relative">
          <button
            onClick={() => setWishlistOpen(true)}
            className="relative text-gray-700 hover:text-black transition"
          >
            <FaHeart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-pink-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setCartOpen(true)}
            className="relative text-gray-700 hover:text-black transition"
          >
            <FaShoppingCart className="w-5 h-5" />
            {cartCounter > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {cartCounter}
              </span>
            )}
          </button>

          <button
            onClick={() => setCustomerOpen(true)}
            className="text-gray-700 hover:text-black transition relative"
          >
            <FaUser className="w-5 h-5" />
          </button>
        </div>
      </div>

      <WishlistModal
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
      />
      <CartModal
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />
      <CustomerModal
        isOpen={customerOpen}
        onClose={() => setCustomerOpen(false)}
      />
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </nav>
  );
};

export default Navbar;
