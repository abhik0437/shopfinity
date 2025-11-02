// Implement your code for cart reducer
import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import {doc, setDoc} from "firebase/firestore";
import { db } from "../../config/firebase.js";
export const setCart = createAsyncThunk("cart/setCart", async(details, thunkAPI)=>{
  const {newCart, uid} = details;


  try{
    const cartRef = doc(db, "usersCarts", uid);
    await setDoc(cartRef, newCart);

    return newCart.products;
  }catch(error){
    thunkAPI.rejectWithValue("Unable to update cart, please try again later!");
  }

})

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        products: [],
        error: null,
        loading: false
    },
    reducers: {

      addCart: (state, action)=>{
        state.products=action.payload;
      }

    },

    extraReducers: (builder)=>{
        builder.addCase("cart/setCart/pending", (state, action)=>{
            state.loading=true;
        })
        .addCase("cart/setCart/fulfilled", (state, action)=>{
            state.products = action.payload;
            state.loading=false;
        })
        .addCase("cart/setCart/rejected", (state, action)=>{
            state.loading=false;
            state.error = action.payload;
        })
        
    }
})

export const cartActions = cartSlice.actions;
export const cartReducer = cartSlice.reducer;


