import api from "../api";
import { Brand } from "@/types";

export const fetchBrands = async (): Promise<Brand[]> => {
  const { data } = await api.get("/brands");
  return data.data ?? data;
};
