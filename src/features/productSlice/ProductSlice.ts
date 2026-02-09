import { createSlice } from "@reduxjs/toolkit";
import type { IProduct } from "../../types";



export const ProductSlice = createSlice({
    name: 'product',
    initialState : {
        product: null,
        search: null,
        data: [],
    },
    reducers : {
        minPriceOfTheType: (state, acitons) => {
            state.product = acitons.payload
        },
        searchItems: (state, actions) => {
            state.search = actions.payload

        },
        allProducts: (state, {payload}) => {
            if(payload){
                state.data = payload?.filter((item:IProduct) => item)
            }
            
        }
    }
})

export const {minPriceOfTheType, searchItems, allProducts} = ProductSlice.actions
export default ProductSlice.reducer
