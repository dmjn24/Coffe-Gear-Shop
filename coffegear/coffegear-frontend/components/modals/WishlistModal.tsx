"use client";

import React from "react";
import { createPortal } from "react-dom";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { addToCart } from "@/redux/slices/cartSlice";
import {
  removeFromWishlist,
  clearWishlist,
} from "@/redux/slices/wishlistSlice";
import Link from "next/link";
import { FaTimes, FaShoppingCart } from "react-icons/fa";

interface WishlistModalProps {
  open: boolean;
  onClose: () => void;
}

const WishlistModal: React.FC<WishlistModalProps> = ({ open, onClose }) => {
  const items = useAppSelector((state) => state.wishlist.items);
  const dispatch = useAppDispatch();

  const modalRoot =
    typeof window !== "undefined"
      ? document.getElementById("modal-root")
      : null;

  if (!open || !modalRoot) return null;

  const handleMoveToCart = (item: {
    id: number;
    title: string;
    image?: string;
    price?: number;
  }) => {
    dispatch(
      addToCart({
        id: item.id,
        title: item.title,
        image: item.image || "/placeholder.png",
        price: item.price ?? 0,
        quantity: 1,
      })
    );
    dispatch(removeFromWishlist(item.id));
  };

  return createPortal(
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-start pt-20 z-50 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white p-6 rounded-xl w-96 shadow-xl animate-scaleIn flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold mb-4 border-b pb-2">
          Your Wishlist
        </h2>

        {items.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            Your wishlist is empty.
          </p>
        ) : (
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 border p-2 rounded-lg shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-16 object-cover rounded"
                />

                <div className="flex-1 flex flex-col">
                  <Link
                    href={`/product/${item.id}`}
                    className="font-medium hover:underline"
                    onClick={onClose}
                  >
                    {item.title}
                  </Link>

                  <p className="text-gray-700 font-semibold">${item.price}</p>

                  <button
                    onClick={() => handleMoveToCart(item)}
                    className="mt-2 flex items-center justify-center gap-1 px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                  >
                    <FaShoppingCart className="w-3 h-3" /> Move to Cart
                  </button>
                </div>

                <button
                  onClick={() => dispatch(removeFromWishlist(item.id))}
                  className="text-red-500 hover:text-red-700"
                  title="Remove from wishlist"
                >
                  <FaTimes />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 flex justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            Close
          </button>

          {items.length > 0 && (
            <button
              onClick={() => dispatch(clearWishlist())}
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
            >
              Clear All
            </button>
          )}
        </div>
      </div>
    </div>,
    modalRoot
  );
};

export default WishlistModal;
