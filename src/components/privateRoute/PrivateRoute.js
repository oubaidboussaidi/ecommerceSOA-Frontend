import React from "react";
import { Redirect, Route } from "react-router-dom";
import { useSelector } from "react-redux";

const PrivateRoute = ({ component: Component, ...rest }) => {
    const isLogged = useSelector((state) => state?.isLoggedReducer);
    const authState = useSelector((state) => state?.authReducer);

    // Check if user is authenticated (either by isLogged state or by having a valid token)
    const isAuthenticated = isLogged || authState?.isAuthenticated;

    return (
        <Route
            {...rest}
            render={(props) => {
                return isAuthenticated ? (
                    <Component {...props} />
                ) : (
                    <Redirect to="/login" />
                );
            }}
        />
    );
};

export default PrivateRoute;

