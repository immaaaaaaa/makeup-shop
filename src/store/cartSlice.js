import { createSlice } from "@reduxjs/toolkit";

const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    return [];
  }
};

const saveCart = (items) => {
  localStorage.setItem("cart", JSON.stringify(items));
};

const initialState = {
  items: loadCart(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((item) => item.uid === product.uid);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          uid: product.uid,
          name: product.name,
          brand: product.brand,
          price: product.price,
          image: product.image,
          quantity: 1,
        });
      }
      saveCart(state.items);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.uid !== action.payload);
      saveCart(state.items);
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.uid === action.payload);
      if (item) {
        item.quantity += 1;
        saveCart(state.items);
      }
    },
    decreaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.uid === action.payload);
      if (!item) return;

      item.quantity -= 1;
      if (item.quantity === 0) {
        state.items = state.items.filter((i) => i.uid !== action.payload);
        saveCart(state.items);
      }
    },
    clearCart: (state) => {
      state.items = [];
      saveCart(state.items);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;
