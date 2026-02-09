import { createApi,fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { IProduct, PaymentOrder } from "../types";


export const BasketApi = createApi({
    reducerPath: 'basketApi',
    baseQuery: fetchBaseQuery({
        baseUrl: `${import.meta.env.VITE_API_URL}api/basket`,
        prepareHeaders: (headers) => {
            const token = localStorage.getItem('accessToken')

            if(token) {
                headers.set('authorization', `Berear ${token}`)
            }
            return headers
        }
    }),
    endpoints: builder => ({
        addBasket : builder.mutation<any, any>({
            query: (data) => ({
                url:'/',
                method: "POST",
                body: {data}
        })
    }),
        getBasket: builder.query<any, null>({
            query: () => '/'
        }),
        getProducts: builder.mutation<IProduct[], string[] | null>({
            query: (credentials) => ({
                url: '/products',
                method: "POST",
                body: {credentials}
            })
        }),
        remove: builder.mutation<IProduct[], string[] | null>({
            query: (credentials) => ({
                url: '/',
                method: "DELETE",
                body: {credentials}
            })
        }),
        payment:  builder.mutation<any, PaymentOrder>({
            query: (data) => ({
                url: '/payment',
                method: "POST",
                body: data
            })
        }),
        clear: builder.mutation<string, string>({
            query: () => ({
                url: '/clear',
                method: "DELETE",
                body: ''
            })
        })
    })

})
export const {useAddBasketMutation, useGetBasketQuery, useGetProductsMutation, useRemoveMutation, usePaymentMutation, useClearMutation} = BasketApi