import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

import axios from "axios";

export const fetchProductThunk=createAsyncThunk("product/fetchProductThunk",async()=>{
    const response=await axios.get("https://dummyjson.com/products")
    return response.data
})

const productSlice=createSlice({
    name:"product",
    initialState:{
        product:[],
        pending:false,   // we use inital state here
        error:""
    },
    reducers:{
                            //normal reducers cant accept the asynchronous oppration 
                            //so its use extraReducers to act its part
                            // becouse the action is not happening inside the same slice
    },
    extraReducers:(builder)=>{
    builder.addCase(fetchProductThunk.pending,(state,payload)=>{
        state.pending=true,
        state.error="",
        state.product=[]


    }),
    builder.addCase(fetchProductThunk.fulfilled,(state,payload)=>{
        console.log(payload.payload.products);
        
        state.pending=false,
        state.error="",
        state.product=payload.payload.products
    }),
    builder.addCase(fetchProductThunk.rejected,(state,payload)=>{
        state.pending=false,
        state.error="something went wrong",
        state.product=[]
    })

    } 
})

export default productSlice.reducer