import { fetchApiProducts, fetchLocalProducts } from "./productService";
import { fetchStart, fetchSuccess, fetchError } from "../store/productSlice";
export const fetchProducts = () => async (dispatch) => {
  dispatch(fetchStart());
  try {
    const [local, api] = await Promise.all([
      fetchLocalProducts(),
      fetchApiProducts(),
    ]);
    dispatch(fetchSuccess([...local, ...api]));
  } catch (error) {
    dispatch(fetchError(error.message));
  }
};
