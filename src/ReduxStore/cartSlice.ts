import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
// 👜 Store = backpack
// 🗂️ Slice = pocket in backpack (e.g., cart pocket)
interface CartItem {
    id ?: string;
    name ?: string;
    price ?: number;
    description ?: string;
    stock ?: number;
    category  ?: string;   
    discount ?: number;
    quantity : number;
    image ?: string;
    seller: string;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      // check if item already exists
      const existing = state.items.find(item => item.id === action.payload.id);
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },
    decreaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          // remove if quantity hits 0
          state.items = state.items.filter(i => i.id !== action.payload);
        }
      }
    },
    removeItemFormCart: (state, action: PayloadAction<string>) => {
         const item = state.items.find(i => i.id === action.payload);
         if(item)
         {
          state.items = state.items.filter(i => i.id !== action.payload);
         }
    },
    
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, decreaseQuantity, clearCart,removeItemFormCart } = cartSlice.actions;
export default cartSlice.reducer;

// initialState → cart starts empty.
// addToCart → either adds new product or increases quantity.
// removeFromCart → removes item by ID.
// clearCart → empties everything.
// cartSlice.reducer → rules for this "pocket" go back into the backpack (store).
