import {
    ADD_TO_CART,
    REMOVE_FROM_CART,
    SET_SC_WIDTH,
    SET_SC_HEIGHT,
    SIGN_IN,
    LOGIN_SUCCESS,
    LOGIN_FAIL,
    SIGNUP_SUCCESS,
    SIGNUP_FAIL,
    LOGOUT,
    SET_USER,
    SET_LOADING,
    CLEAR_CART
} from "../types";
import authService from "../../../services/authService";

export const isLoggedAction = (userObj) => {
    return {
        type: SIGN_IN,
        payload: userObj,
    };
};

// Authentication Actions
export const loginAction = (email, password) => async (dispatch) => {
    try {
        dispatch({ type: SET_LOADING, payload: true });
        const data = await authService.login(email, password);

        dispatch({
            type: LOGIN_SUCCESS,
            payload: {
                user: data.user,
                token: data.token
            }
        });

        // Also update the legacy isLogged state
        dispatch(isLoggedAction(data.user));

        return { success: true, data };
    } catch (error) {
        const errorMessage = typeof error === 'string' ? error : error.message || 'Login failed';
        dispatch({
            type: LOGIN_FAIL,
            payload: errorMessage
        });
        return { success: false, error: errorMessage };
    } finally {
        dispatch({ type: SET_LOADING, payload: false });
    }
};

// Google OAuth Login Action
export const googleLoginAction = (tokenId) => async (dispatch) => {
    try {
        dispatch({ type: SET_LOADING, payload: true });
        const data = await authService.googleLogin(tokenId);

        dispatch({
            type: LOGIN_SUCCESS,
            payload: {
                user: data.user,
                token: data.token
            }
        });

        // Also update the legacy isLogged state
        dispatch(isLoggedAction(data.user));

        return { success: true, data };
    } catch (error) {
        const errorMessage = typeof error === 'string' ? error : error.message || 'Google login failed';
        dispatch({
            type: LOGIN_FAIL,
            payload: errorMessage
        });
        return { success: false, error: errorMessage };
    } finally {
        dispatch({ type: SET_LOADING, payload: false });
    }
};

export const signupAction = (firstName, lastName, email, password) => async (dispatch) => {
    try {
        dispatch({ type: SET_LOADING, payload: true });
        const data = await authService.register(firstName, lastName, email, password);

        dispatch({
            type: SIGNUP_SUCCESS,
            payload: data
        });

        return { success: true, message: data };
    } catch (error) {
        const errorMessage = typeof error === 'string' ? error : error.message || 'Signup failed';
        dispatch({
            type: SIGNUP_FAIL,
            payload: errorMessage
        });
        return { success: false, error: errorMessage };
    } finally {
        dispatch({ type: SET_LOADING, payload: false });
    }
};

export const logoutAction = () => (dispatch) => {
    authService.logout();
    dispatch({ type: LOGOUT });
    dispatch(isLoggedAction(null));
};

export const setUserAction = (user) => {
    return {
        type: SET_USER,
        payload: user
    };
};

// ADD Object to cart
export const addToCartAction = (payload) => {
    return {
        type: ADD_TO_CART,
        payload: payload,
    };
};
// Remove Object from cart

export const removeFromCartAction = (payload) => {
    return {
        type: REMOVE_FROM_CART,
        payload: payload,
    };
};

export const clearCartAction = () => {
    return {
        type: CLEAR_CART,
    };
};

// is mobile action
export const isMobileAction = () => {
    return {
        type: "IS_MOBILE",
    };
};

export const setScWidth = (sizeObj) => {
    return {
        type: SET_SC_WIDTH,
        payload: sizeObj,
    };
};
export const setScHeight = (sizeObj) => {
    return {
        type: SET_SC_HEIGHT,
        payload: sizeObj,
    };
};

