import React from "react";
import "./App.css";

import {
    HomeContainer,
    Error,
    ShopContainer,
    NavbarContainer,
    About,
    UserDashboardContainer,
    Login,
    Signup,
    PrivateRoute,
    ForgotPassword,
    CartContainer,
    AdminDashboard,
    SellerDashboard,
} from "./components";
import { HashRouter as Router, Switch, Route } from "react-router-dom";

function App() {
    return (
        <>
            <Router>
                <NavbarContainer />
                <Switch>
                    <Route exact path="/" render={() => <HomeContainer />} />
                    <Route exact path="/shop" render={() => <ShopContainer />} />
                    <Route path="/shop/:category" render={() => <ShopContainer />} />
                    <Route path="/about" render={() => <About />} />
                    <Route path="/login" render={() => <Login />} />
                    <Route path="/signup" render={() => <Signup />} />
                    <Route path="/cart" render={() => <CartContainer />} />
                    <Route
                        path="/forgot-password"
                        render={() => <ForgotPassword />}
                    />

                    <PrivateRoute
                        exact
                        path="/user-dashboard"
                        component={UserDashboardContainer}
                    />
                    <PrivateRoute
                        exact
                        path="/admin-dashboard"
                        component={AdminDashboard}
                    />
                    <PrivateRoute
                        exact
                        path="/seller-dashboard"
                        component={SellerDashboard}
                    />
                    <Route path="/*" render={() => <Error />} />
                </Switch>
            </Router>
        </>
    );
}

export default App;
