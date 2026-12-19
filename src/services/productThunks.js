import { fetchApiProducts } from "./productService";
import { fetchStart, fetchSuccess, fetchError } from "../store/productSlice";
export const fetchProducts = () => async (dispatch) => {
  dispatch(fetchStart());
  try {
    const products = await fetchApiProducts();
    dispatch(fetchSuccess(products));
  } catch (error) {
    dispatch(fetchError(error.message));
  }
};
