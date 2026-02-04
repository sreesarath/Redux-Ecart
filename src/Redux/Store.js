import { configureStore } from "@reduxjs/toolkit";
import productSliceReducer from './Slices/ProductSlice'

export const store=configureStore({
    reducer:{
      productReducer:productSliceReducer
    }
})