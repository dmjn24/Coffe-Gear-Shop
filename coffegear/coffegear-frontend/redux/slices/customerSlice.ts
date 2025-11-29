import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Customer {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  postalCode?: string;
  country?: string;
}

interface CustomerState {
  customer: Customer;
}

const loadCustomer = (): Customer => {
  if (typeof window === "undefined") return defaultCustomer;
  try {
    const saved = localStorage.getItem("customer");
    return saved ? JSON.parse(saved) : defaultCustomer;
  } catch {
    return defaultCustomer;
  }
};

const defaultCustomer: Customer = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
  country: "",
};

const initialState: CustomerState = {
  customer: loadCustomer(),
};

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    updateCustomer(state, action: PayloadAction<Partial<Customer>>) {
      state.customer = { ...state.customer, ...action.payload };

      if (typeof window !== "undefined") {
        localStorage.setItem("customer", JSON.stringify(state.customer));
      }
    },
    clearCustomer(state) {
      state.customer = defaultCustomer;

      if (typeof window !== "undefined") {
        localStorage.removeItem("customer");
      }
    },
  },
});

export const { updateCustomer, clearCustomer } = customerSlice.actions;
export default customerSlice.reducer;
