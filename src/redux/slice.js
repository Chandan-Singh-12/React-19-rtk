
import {createSlice} from '@reduxjs/toolkit'
const initialState={
    items:localStorage.getItem('card')?JSON.parse(localStorage.getItem('card')):[]
}

const addToCard=createSlice({
    name:"card",
    initialState,
    reducers:{
        addItem:(state,action)=>{
            // state.value +=1
            state.items.push(action.payload)
            localStorage.setItem('card',JSON.stringify(state.items))
        },
        removeItem:(state,action)=>{
            const cardData=state.items.filter((item)=>item.id != action.payload.id)
            state.items=cardData
            localStorage.setItem('card',JSON.stringify(cardData))
            
        },
        clearItem:(state)=>{
            state.items=[]
        },
    }
})

export const {addItem ,removeItem ,clearItem}=addToCard.actions
export default addToCard.reducer