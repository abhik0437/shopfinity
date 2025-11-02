import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import {getDoc, doc} from "firebase/firestore";
import { db } from "../../config/firebase.js";

export const initializeOrders = createAsyncThunk("orders/initializeOrders", async (uid, thunkAPI)=>{
    try{
        const orderRef = doc(db, "usersOrders", uid);
        const ordersSnap = await getDoc(orderRef);
        if(ordersSnap.exists()){
        const orders = ordersSnap.data();
        console.log(orders);
        return orders.orders;
        }else{
            return [];
        }

        

    }catch(error){
        thunkAPI.rejectWithValue(error);
    }
})

const orderSlice = createSlice({
    name: "orders",
    initialState: {
        orders: [],
        error: null,
        loading: false
    },
    reducers: {

    },

    extraReducers: (builder)=>{
        builder.addCase("orders/initializeOrders/pending", (state, action)=> {
            state.loading=true;
            
        })
        .addCase("orders/initializeOrders/fulfilled", (state, action)=>{
            state.orders = action.payload;
            state.loading = false;
        })
        .addCase("orders/initializeOrders/rejected", (state, action)=>{
                    state.error= action.payload;
                    
        })
    }
});

export const ordersReducer = orderSlice.reducer;

