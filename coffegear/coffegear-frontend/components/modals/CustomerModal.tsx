"use client";

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { updateCustomer } from "@/redux/slices/customerSlice";
import { motion, AnimatePresence } from "framer-motion";

interface CustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface CustomerFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

const CustomerModal: React.FC<CustomerModalProps> = ({ isOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const customer = useAppSelector((state) => state.customer.customer);

  const [mounted, setMounted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CustomerFormData>({
    defaultValues: { ...customer },
  });

  useEffect(() => {
    reset({ ...customer });
  }, [customer, reset]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const onSubmit: SubmitHandler<CustomerFormData> = (data) => {
    dispatch(updateCustomer(data));
    onClose();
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
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl relative"
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Your Information
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm mb-1 font-medium">
                  First Name
                </label>
                <input
                  {...register("firstName", {
                    required: "First name is required",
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
                    required: "Last name is required",
                  })}
                  className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-black/20"
                />
                {errors.lastName && (
                  <p className="text-red-600 text-sm">
                    {errors.lastName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm mb-1 font-medium">Email</label>
                <input
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /[^@\s]+@[^@\s]+\.[^@\s]+/,
                      message: "Invalid email format",
                    },
                  })}
                  className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-black/20"
                />
                {errors.email && (
                  <p className="text-red-600 text-sm">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm mb-1 font-medium">Phone</label>
                <input
                  {...register("phone", { required: "Phone is required" })}
                  className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-black/20"
                />
                {errors.phone && (
                  <p className="text-red-600 text-sm">{errors.phone.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-900 transition"
              >
                Save
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    portalRoot
  );
};

export default CustomerModal;
