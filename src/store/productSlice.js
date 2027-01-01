import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  status: "idle",
  error: null,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    fetchStart: (state) => {
      state.status = "loading";
      state.error = null;
    },
    fetchSuccess: (state, action) => {
      state.status = "succeeded";
      state.items = action.payload;
    },
    fetchError: (state, action) => {
      state.status = "failed";
      state.error = action.payload;
    },
    productAdded: (state, action) => {
      state.items.unshift(action.payload);
    },
    productUpdated: (state, action) => {
      state.items = state.items.map((p) =>
        p.uid === action.payload.uid ? action.payload : p,
      );
    },
    productRemoved: (state, action) => {
      state.items = state.items.filter((p) => p.uid !== action.payload);
    },
  },
});
export const {
  fetchStart,
  fetchSuccess,
  fetchError,
  productAdded,
  productUpdated,
  productRemoved,
} = productSlice.actions;
export default productSlice.reducer;
