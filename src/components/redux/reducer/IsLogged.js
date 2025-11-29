import { SIGN_IN, LOGOUT, LOGIN_SUCCESS } from "../types";
import authService from "../../../services/authService";

// Initialize state from localStorage
const initialState = authService.isAuthenticated();

const isLoggedReducer = (state = initialState, action) => {
    switch (action.type) {
        case SIGN_IN:
            return action.payload ? true : false;

        case LOGIN_SUCCESS:
            return true;

        case LOGOUT:
            return false;

        default:
            return state;
    }
};

export default isLoggedReducer;

