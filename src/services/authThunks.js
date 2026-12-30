import { loginStart, loginSuccess, loginFailure } from "../store/authSlice";
import { loginRequest, registerRequest } from "./authService";

export const login = (email, password) => async (dispatch) => {
  dispatch(loginStart());
  try {
    const user = await loginRequest(email, password);
    dispatch(loginSuccess(user));
  } catch (error) {
    dispatch(loginFailure(error.message));
  }
};

export const register = (name, email, password) => async (dispatch) => {
  dispatch(loginStart());
  try {
    const user = await registerRequest(name, email, password);
    dispatch(loginSuccess(user));
  } catch (error) {
    dispatch(loginFailure(error.message));
  }
};
