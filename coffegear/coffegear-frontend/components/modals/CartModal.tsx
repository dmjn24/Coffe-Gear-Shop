"use client";

import React, { useState } from "react";
import { createPortal } from "react-dom";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
} from "@/redux/slices/cartSlice";
import Link from "next/link";
import { FaTimes, FaPlus, FaMinus } from "react-icons/fa";

interface CartModalProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

const CartModal: React.FC<CartModalProps> = ({ open, onClose, onCheckout }) => {
  const items = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();

  const modalRoot =
    typeof window !== "undefined"
      ? document.getElementById("modal-root")
      : null;

  if (!open || !modalRoot) return null;

  const totalPrice = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return createPortal(
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-end z-50 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white h-full w-[420px] max-w-full p-6 shadow-2xl animate-slideInRight overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Your Cart</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-black">
            <FaTimes size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <p className="text-gray-500 text-center py-12">Your cart is empty.</p>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 border p-3 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-16 object-cover rounded-lg"
                />

                <div className="flex-1">
                  <Link
                    href={`/product/${item.id}`}
                    className="font-medium hover:underline"
                    onClick={onClose}
                  >
                    {item.title}
                  </Link>

                  <p className="text-gray-700 font-semibold mt-1">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>

                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: Math.max(1, item.quantity - 1),
                          })
                        )
                      }
                      className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
                    >
                      <FaMinus size={12} />
                    </button>

                    <span className="font-semibold">{item.quantity}</span>

                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity + 1,
                          })
                        )
                      }
                      className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
                    >
                      <FaPlus size={12} />
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaTimes />
                </button>
              </div>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <div className="mt-6 border-t pt-4">
            <div className="flex justify-between text-lg font-semibold mb-5">
              <span>Total:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between gap-3">
              <button
                onClick={() => dispatch(clearCart())}
                className="w-full py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Clear
              </button>

              <button
                onClick={onCheckout}
                className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    modalRoot
  );
};

export default CartModal;
