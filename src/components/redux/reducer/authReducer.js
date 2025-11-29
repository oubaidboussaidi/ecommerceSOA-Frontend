import {
    LOGIN_SUCCESS,
    LOGIN_FAIL,
    SIGNUP_SUCCESS,
    SIGNUP_FAIL,
    LOGOUT,
    SET_USER,
    SET_LOADING
} from "../types";
import authService from "../../../services/authService";

const initState = {
    user: authService.getCurrentUser(),
    token: authService.getToken(),
    isAuthenticated: authService.isAuthenticated(),
    loading: false,
    error: null,
    successMessage: null
};

const authReducer = (state = initState, action) => {
    switch (action.type) {
        case SET_LOADING:
            return {
                ...state,
                loading: action.payload,
                error: null
            };

        case LOGIN_SUCCESS:
            return {
                ...state,
                user: action.payload.user,
                token: action.payload.token,
                isAuthenticated: true,
                loading: false,
                error: null
            };

        case LOGIN_FAIL:
            return {
                ...state,
                user: null,
                token: null,
                isAuthenticated: false,
                loading: false,
                error: action.payload
            };

        case SIGNUP_SUCCESS:
            return {
                ...state,
                loading: false,
                error: null,
                successMessage: action.payload
            };

        case SIGNUP_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload,
                successMessage: null
            };

        case LOGOUT:
            return {
                ...state,
                user: null,
                token: null,
                isAuthenticated: false,
                error: null,
                successMessage: null
            };

        case SET_USER:
            return {
                ...state,
                user: action.payload,
                isAuthenticated: !!action.payload
            };

        default:
            return state;
    }
};

export default authReducer;

