import { ADD_TO_CART, REMOVE_FROM_CART } from "../types";

// Helper to sync with local storage
const setLocalStorage = (cartArr) => {
    localStorage.setItem("CART_DATA", JSON.stringify(cartArr));
};

const getFromLocalStorage = () => {
    const data = JSON.parse(localStorage.getItem("CART_DATA"));
    return data || [];
};

const initState = getFromLocalStorage();

const cartReducer = (state = initState, action) => {
    let newState;
    switch (action.type) {
        case ADD_TO_CART:
            const existingItemIndex = state.findIndex(
                (item) => item.id === action.payload.id
            );

            if (existingItemIndex >= 0) {
                // Item exists, update it
                newState = state.map((item, index) =>
                    index === existingItemIndex
                        ? { ...action.payload } // Use the payload which should have the new count
                        : item
                );
            } else {
                // New item, add it
                newState = [...state, { ...action.payload, count: 1 }];
            }

            setLocalStorage(newState);
            return newState;

        case REMOVE_FROM_CART:
            newState = state.filter((item) => item.id !== action.payload.id);
            setLocalStorage(newState);
            return newState;

        case "CLEAR_CART":
            newState = [];
            setLocalStorage(newState);
            return newState;

        default:
            return state;
    }
};

export default cartReducer;
