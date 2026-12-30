import { createOrderRequest, fetchOrdersRequest } from "./orderService";
import {
  orderStart,
  orderSuccess,
  orderFailure,
  ordersLoaded,
} from "../store/orderSlice";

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

export const fetchOrders = (userId) => async (dispatch) => {
  dispatch(orderStart());
  try {
    const orders = await fetchOrdersRequest(userId);
    dispatch(ordersLoaded(orders));
  } catch (error) {
    dispatch(orderFailure(error.message));
  }
};
