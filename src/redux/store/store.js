import { configureStore } from "@reduxjs/toolkit";
// Import your reducer and use them accordingly
import { authReducer } from "../reducers/authReducer.js";
import {cartReducer} from "../reducers/cartReducer.js";
import {productReducer} from "../reducers/productsReducer.js";
// Note that you have to name the auth ,product and cart only.
import { ordersReducer } from "../reducers/orderReducer.js";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    cart: cartReducer,
    orders:ordersReducer
  }
});

// Expose the store to window for debugging in development mode do not modify the below code or else the test case will not run
if (process.env.NODE_ENV === 'development') {
  window.store = store;
}
