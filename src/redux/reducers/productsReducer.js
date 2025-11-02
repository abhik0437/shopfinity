// Implement your code for product reducer
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {collection, getDocs, where, query} from "firebase/firestore";
import {db} from "../../config/firebase.js";

export const initializeProducts = createAsyncThunk("products/getInitialState", async (priceRange)=> {
 
    const productRef =  collection(db, "products");
    const q = query(productRef, where("price", "<=", Number(priceRange)));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc)=> doc.data());


});

const productSlice = createSlice({
    name: "products",
    initialState: {
        products: [],
        filteredProducts: [],  //for search and fitler
        loading: false,
        error: null
    },

    reducers: {
        filter: (state, action)=>{
            const filters = action.payload;
            const newFilteredProducts = [];
            if(filters.length>0){
                for (let product of state.products){
                if(filters.includes(product.category)){
                    newFilteredProducts.push(product);
                }
                
            }
            state.filteredProducts=newFilteredProducts;
            
            }else{
                state.filteredProducts=[...state.products];
            }
        },

        queryProducts: (state, action)=>{
            const productTitles = action.payload;
            if(productTitles.length<=0){
                state.filteredProducts = [...state.products];
            }else{

                const newFilteredProducts = state.filteredProducts.filter((product)=>{
                for(let title of productTitles){
                    if(title===product.title){
                        return true;
                    }
                }

                return false;
            });

            state.filteredProducts = newFilteredProducts;

            }
            
        }
    },

    extraReducers: (builder) => {
        builder.addCase(initializeProducts.pending, (state,action) => {
            state.loading= true;
            state.error= null;
        })
        .addCase(initializeProducts.fulfilled, (state, action) => {
            state.products = action.payload;
            state.filteredProducts=action.payload;
            state.loading = false;
        })
        .addCase(initializeProducts.rejected, (state, action)=> {
            state.loading=false;
            state.error = action.error.message;
        })
    }


});

export const productReducer = productSlice.reducer;
export const  productActions = productSlice.actions;
export const productSelector = (state)=> state.products.filteredProducts;
