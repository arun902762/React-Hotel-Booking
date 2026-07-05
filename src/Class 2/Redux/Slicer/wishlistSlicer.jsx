import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

const initialState = []


export const wishlistSlice = createSlice({
      name: "wishlist",
      initialState,
      reducers: {
            addToWish(state, action) {
                  let HotelExist = state.find((el) => el.id == action.payload.id);
                  if (HotelExist) {
                        toast.success("Hotel Already Exist")
                        return state;
                  }
                  else {
                        state.push(action.payload)
                  }

            },
            removeFromWish(state, action) {
                  return state.filter((el) => { return el.id !== action.payload })
            }
      }
})

// Action creators are generated for each case reducer function
export const { addToWish, removeFromWish } = wishlistSlice.actions

export default wishlistSlice.reducer