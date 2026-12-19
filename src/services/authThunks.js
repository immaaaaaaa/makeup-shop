import { loginRequest } from "./authService";
import { loginStart, loginSuccess, loginFailure } from "../store/authSlice";

export const login = (email, password) => async (dispatch) => {
  dispatch(loginStart());
  try {
    const user = await loginRequest(email, password);
    dispatch(loginSuccess(user));
  } catch (error) {
    dispatch(loginFailure(error.message));
  }
};
