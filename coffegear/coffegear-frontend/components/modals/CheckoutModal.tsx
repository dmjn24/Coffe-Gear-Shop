"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useForm, SubmitHandler } from "react-hook-form";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { updateCustomer } from "@/redux/slices/customerSlice";
import { clearCart } from "@/redux/slices/cartSlice";
import { motion, AnimatePresence } from "framer-motion";
import { useCreateOrder } from "@/hooks/useOrders";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface CheckoutFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  paymentMethod: "cod";
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const customer = useAppSelector((state) => state.customer.customer);
  const cartItems = useAppSelector((state) => state.cart.items);
  const { mutate: submitOrder, isPending } = useCreateOrder();

  const [mounted, setMounted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    defaultValues: {
      ...customer,
      address: "",
      city: "",
      postalCode: "",
      country: "",
      paymentMethod: "cod",
    },
  });

  useEffect(() => {
    reset({
      ...customer,
      address: customer.address || "",
      city: customer.city || "",
      postalCode: customer.postalCode || "",
      country: customer.country || "",
      paymentMethod: "cod",
    });
  }, [customer, reset]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const onSubmit: SubmitHandler<CheckoutFormData> = (data) => {
    dispatch(updateCustomer(data));

    submitOrder(
      {
        customer: data,
        cart: cartItems,
      },
      {
        onSuccess: () => {
          dispatch(clearCart());
          reset();
          onClose();
          alert("Order submitted successfully!");
        },
        onError: (err) => {
          console.error(err);
          alert("Error submitting order");
        },
      }
    );
  };

  if (!mounted) return null;

  const portalRoot = document.getElementById("modal-root");
  if (!portalRoot) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-60 overflow-auto"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white w-full max-w-3xl p-6 rounded-2xl shadow-xl relative"
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Checkout
            </h2>

            <div className="mb-6">
              <h3 className="font-medium mb-2">Cart Summary</h3>
              <ul className="space-y-1 max-h-48 overflow-y-auto border p-2 rounded">
                {cartItems.map((item) => (
                  <li key={item.id} className="flex justify-between">
                    <span>
                      {item.title} x {item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between font-semibold mt-2">
                <span>Total:</span>
                <span>
                  $
                  {cartItems
                    .reduce((sum, i) => sum + i.price * i.quantity, 0)
                    .toFixed(2)}
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1 font-medium">
                    First Name
                  </label>
                  <input
                    {...register("firstName", {
                      required: "First name required",
                    })}
                    className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-black/20"
                  />
                  {errors.firstName && (
                    <p className="text-red-600 text-sm">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm mb-1 font-medium">
                    Last Name
                  </label>
                  <input
                    {...register("lastName", {
                      required: "Last name required",
                    })}
                    className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-black/20"
                  />
                  {errors.lastName && (
                    <p className="text-red-600 text-sm">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1 font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    {...register("email", { required: "Email required" })}
                    className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-black/20"
                  />
                  {errors.email && (
                    <p className="text-red-600 text-sm">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm mb-1 font-medium">
                    Phone
                  </label>
                  <input
                    {...register("phone", { required: "Phone required" })}
                    className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-black/20"
                  />
                  {errors.phone && (
                    <p className="text-red-600 text-sm">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm mb-1 font-medium">
                  Address
                </label>
                <input
                  {...register("address", { required: "Address required" })}
                  className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-black/20"
                />

                <div className="grid grid-cols-3 gap-4 mt-2">
                  <input
                    {...register("city", { required: "City required" })}
                    placeholder="City"
                    className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-black/20"
                  />
                  <input
                    {...register("postalCode", {
                      required: "Postal code required",
                    })}
                    placeholder="Postal Code"
                    className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-black/20"
                  />
                  <input
                    {...register("country", { required: "Country required" })}
                    placeholder="Country"
                    className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-black/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-1 font-medium">
                  Payment Method
                </label>
                <select
                  {...register("paymentMethod")}
                  className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-black/20"
                >
                  <option value="cod">Cash on Delivery</option>
                </select>
              </div>

              <button
                disabled={isPending}
                className="w-full bg-black text-white py-2 rounded-lg"
              >
                {isPending ? "Submitting..." : "Submit Order"}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    portalRoot
  );
};

export default CheckoutModal;
