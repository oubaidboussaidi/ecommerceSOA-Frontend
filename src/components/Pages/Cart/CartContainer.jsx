import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Cart from "./Cart";
import { addToCartAction, removeFromCartAction, clearCartAction } from "../../redux/actions/Actions";

const CartContainer = () => {
    const dispatch = useDispatch();   // ✅ FIXED

    const cartArr = useSelector((state) => state.cartReducer);

    // Calculate total
    const total = cartArr.reduce((acc, item) => acc + (item.price * item.count), 0);

    const handleIncrease = (product) => {
        dispatch(addToCartAction({ ...product, count: product.count + 1 }));
    };

    const handleDecrease = (product) => {
        if (product.count > 1) {
            dispatch(addToCartAction({ ...product, count: product.count - 1 }));
        }
    };

    const handleRemove = (product) => {
        dispatch(removeFromCartAction(product));
    };

    const handleClearCart = () => {
        dispatch(clearCartAction());
    };

    return (
        <Cart
            cartArr={cartArr}
            total={total}
            handleIncrease={handleIncrease}
            handleDecrease={handleDecrease}
            handleRemove={handleRemove}
            handleClearCart={handleClearCart}
        />
    );
};

export default CartContainer;
