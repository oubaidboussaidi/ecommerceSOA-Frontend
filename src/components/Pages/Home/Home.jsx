import React from "react";
import {
    // AccessoriesSec,
    HomeHeader,
    WMHero,
    // ProductsRowSec,
} from "./components";

import { Footer } from "../../../components";
import TopProducts from "./TopProducts";
import "./home.scss";

const Home = () => {
    return (
        <>
            <HomeHeader />
            <WMHero />
            {/* Commented out until products are ready */}
            {/* <ProductsRowSec /> */}
            {/* <AccessoriesSec /> */}
            <div id="top-products">
                <TopProducts />
            </div>
            <Footer />
        </>
    );
};

export default Home;

