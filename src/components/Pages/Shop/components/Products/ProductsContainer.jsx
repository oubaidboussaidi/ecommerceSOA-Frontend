import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Grid from "@material-ui/core/Grid";
import Pagination from "@material-ui/lab/Pagination";
import axios from "axios";
import "./product.scss";
import { addToCartAction } from "../../../../redux/actions";
import Product from "./Product";
import { ProductPreloader } from "../../../../Preloaders";

const ProductsContainer = (props) => {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState(null);
    const [page, setPage] = useState(1);
    const itemsPerPage = 6;

    // Redux
    const dispatch = useDispatch();

    // Fetching data handling
    const fetchData = async () => {
        try {
            let url = `${process.env.REACT_APP_API_URL}/api/products`;
            if (props.category) {
                url = `${process.env.REACT_APP_API_URL}/api/products/category/${props.category}`;
            }
            const result = await axios.get(url);
            setData(result.data);
            setFilteredData(result.data);
            setLoading(false);
        } catch (err) {
            console.log(err.message);
            setLoading(false);
        }
    };

    // More info dialog implementing
    const [dialogData, setDialogData] = useState({});
    const [openProductInfoDialog, setOpenProductInfoDialog] = useState(false);
    const [
        scrollForProductInfoDialog,
        setScrollForProductInfoDialog,
    ] = useState("paper");

    // handle more info of each product
    const handleClickOpenProdcutInfoDialog = (scrollType, dialogData) => () => {
        setOpenProductInfoDialog(true);
        setScrollForProductInfoDialog(scrollType);
        setDialogData(dialogData);
    };

    // handle close more info of each product
    const handleCloseProductInfoDialog = () => {
        setOpenProductInfoDialog(false);
    };

    // filtering data
    const [filteredData, setFilteredData] = useState([]);

    // dispatching selected product to store
    const cartArr = useSelector((state) => state.cartReducer);
    const handleDispatchProduct = (product) => {
        product.count = 1;
        dispatch(addToCartAction(product));
    };

    useEffect(() => {
        setLoading(true);
        setPage(1); // Reset to first page on category change
        fetchData();
    }, [props.category]);

    // Pagination logic
    const indexOfLastItem = page * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    const handlePageChange = (event, value) => {
        setPage(value);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            {loading ? (
                <div className="pp-container">
                    <Grid container spacing={4} alignContent="space-between">
                        <Preloader />
                        <Preloader />
                        <Preloader />
                        <Preloader />
                        <Preloader />
                        <Preloader />
                    </Grid>
                </div>
            ) : (
                <div className="products-container">
                    <Grid container spacing={4} alignContent="space-between">
                        {currentItems.map((item) => {
                            return (
                                <Product
                                    key={item.id}
                                    product={item}
                                    openProductinfoDialog={
                                        openProductInfoDialog
                                    }
                                    handleCloseProductInfoDialog={
                                        handleCloseProductInfoDialog
                                    }
                                    scrollProductInfoDialog={
                                        scrollForProductInfoDialog
                                    }
                                    handleClickOpenProdcutInfoDialog={
                                        handleClickOpenProdcutInfoDialog
                                    }
                                    handleDispatchProduct={
                                        handleDispatchProduct
                                    }
                                    dialogData={dialogData}
                                />
                            );
                        })}
                    </Grid>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            marginTop: '40px',
                            marginBottom: '20px'
                        }}>
                            <Pagination
                                count={totalPages}
                                page={page}
                                onChange={handlePageChange}
                                color="primary"
                                size="large"
                                showFirstButton
                                showLastButton
                            />
                        </div>
                    )}
                </div>
            )}
        </>
    );
};

export default ProductsContainer;

export const Preloader = () => {
    return (
        <Grid item lg={4} xl={4} md={6} sm={6} xs={12} className="pp-item">
            <ProductPreloader />
        </Grid>
    );
};
