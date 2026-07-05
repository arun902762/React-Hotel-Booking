import { configureStore } from '@reduxjs/toolkit'
import { wishlistSlice } from '../wishlistSlicer'

export const wishlistStore = configureStore({
      reducer: {
            wishlist: wishlistSlice.reducer
      }
})