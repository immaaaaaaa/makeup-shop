import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  status: "idle",
  error: null,
};

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    orderStart: (state) => {
      state.status = "loading";
      state.error = null;
    },
    orderSuccess: (state, action) => {
      state.status = "succeeded";
      state.items.push(action.payload);
    },
    orderFailure: (state, action) => {
      state.status = "failed";
      state.error = action.payload;
    },
  },
});
export const { orderStart, orderSuccess, orderFailure } = orderSlice.actions;
export default orderSlice.reducer;
