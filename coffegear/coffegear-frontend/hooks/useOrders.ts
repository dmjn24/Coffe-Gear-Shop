"use client";

import { useMutation } from "@tanstack/react-query";
import {
  createOrder,
  CreateOrderPayload,
  CreateOrderResponse,
} from "@/lib/api/orders";

export const useCreateOrder = () =>
  useMutation<CreateOrderResponse, Error, CreateOrderPayload>({
    mutationFn: createOrder,
  });
