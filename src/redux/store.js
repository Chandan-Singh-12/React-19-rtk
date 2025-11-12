import {configureStore} from '@reduxjs/toolkit'
import cardReducer from './slice'
import productReducer from './productSlice'

 const store =configureStore({
    reducer:{
        card:cardReducer,
        products:productReducer
    }
})

export default store