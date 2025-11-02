// Implement your code for auth reducer
import {createSlice} from '@reduxjs/toolkit';


let authSlice = createSlice(
    {
        name: 'auth',
        initialState: {
            user: null
        },
        reducers: {
            setAuthUser: (state, action)=>{
                state.user=action.payload?.user;

            }


        }
    }
);

export let authActions = authSlice.actions;
export let authReducer = authSlice.reducer;
export let userSelector = (state) => state.auth.user;


