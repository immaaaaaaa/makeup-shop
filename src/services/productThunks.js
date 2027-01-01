import {
  fetchApiProducts,
  fetchLocalProducts,
  createProductRequest,
  updateProductRequest,
  deleteProductRequest,
} from "./productService";
import {
  fetchStart,
  fetchSuccess,
  fetchError,
  productAdded,
  productUpdated,
  productRemoved,
} from "../store/productSlice";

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

const toLocal = (p) => ({ ...p, uid: `local-${p.id}`, source: "local" });

export const addProduct = (product) => async (dispatch) => {
  try {
    const saved = await createProductRequest(product);
    dispatch(productAdded(toLocal(saved)));
    return true;
  } catch {
    return false;
  }
};

export const editProduct = (id, product) => async (dispatch) => {
  try {
    const saved = await updateProductRequest(id, product);
    dispatch(productUpdated(toLocal(saved)));
    return true;
  } catch {
    return false;
  }
};

export const removeProduct = (id) => async (dispatch) => {
  try {
    await deleteProductRequest(id);
    dispatch(productRemoved(`local-${id}`));
    return true;
  } catch {
    return false;
  }
};
