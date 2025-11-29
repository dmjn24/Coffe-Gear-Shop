import api from "../api";
import { CheckoutFormData } from "@/components/modals/CheckoutModal";
import { CartItem } from "@/redux/slices/cartSlice";

export interface CreateOrderPayload {
  customer: CheckoutFormData;
  cart: CartItem[];
}

export interface CreateOrderResponse {
  message: string;
  order_id: number;
}

export const createOrder = async (
  payload: CreateOrderPayload
): Promise<CreateOrderResponse> => {
  const { data } = await api.post("/orders", payload);
  return data;
};
