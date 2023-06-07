import { configureStore } from "@reduxjs/toolkit";
import categorySlice from "./slices/categorySlice";
import coupeSlice from "./slices/coupeSlice";
import cartSlice from "./slices/cartSlice";

export const store = configureStore({
  reducer: {
    category: categorySlice,
    coupe: coupeSlice,
    cart: cartSlice,
  }
})


