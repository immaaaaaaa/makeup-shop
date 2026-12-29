import { createOrderRequest } from "./orderService";
import { orderStart, orderSuccess, orderFailure } from "../store/orderSlice";

export const createOrder = (order) => async (dispatch) => {
  dispatch(orderStart());
  try {
    const saved = await createOrderRequest(order);
    dispatch(orderSuccess(saved));
    return true;
  } catch (error) {
    dispatch(orderFailure(error.message));
    return false;
  }
};
