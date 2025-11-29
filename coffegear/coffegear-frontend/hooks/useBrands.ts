"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchBrands } from "@/lib/api/brands";
import { Brand } from "@/types";

export const useBrands = () =>
  useQuery<Brand[]>({
    queryKey: ["brands"],
    queryFn: fetchBrands,
    staleTime: 1000 * 60 * 10,
  });
