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
  },
});
export const { fetchStart, fetchSuccess, fetchError } = productSlice.actions;
export default productSlice.reducer;
