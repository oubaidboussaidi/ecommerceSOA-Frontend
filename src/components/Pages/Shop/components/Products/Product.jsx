import React, { useState, useEffect } from "react";
import Grid from "@material-ui/core/Grid";
import ShoppingCartIcon from "@material-ui/icons/ShoppingCart";
import FavoriteIcon from "@material-ui/icons/Favorite";
import FavoriteBorderIcon from "@material-ui/icons/FavoriteBorder";
import Button from "@material-ui/core/Button";
import IconButton from "@material-ui/core/IconButton";
import ProductInfoDialog from "../../../../Dialogs/ProductInfoDialog";
import { useSelector } from "react-redux";
import axios from "axios";

const Products = (props) => {
    const {
        product,

        openProductinfoDialog,
        handleCloseProductInfoDialog,
        scrollProductInfoDialog,
        handleClickOpenProdcutInfoDialog,
        dialogData,
        handleDispatchProduct,
    } = props;

    const { id, name, category, imageUrl, price } = product;
    const auth = useSelector((state) => state.authReducer);
    const [isFavorite, setIsFavorite] = useState(false);
    const [favoriteCount, setFavoriteCount] = useState(0);

    useEffect(() => {
        // Check if this product is in user's favorites
        if (auth.isAuthenticated && auth.token) {
            checkFavoriteStatus();
        }
    }, [id, auth.isAuthenticated]);

    const checkFavoriteStatus = async () => {
        try {
            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/api/user/favorites`,
                {
                    headers: {
                        Authorization: `Bearer ${auth.token}`,
                    },
                }
            );
            setIsFavorite(response.data.includes(String(id)));
        } catch (error) {
            console.error("Error checking favorite status:", error);
        }
    };

    const handleToggleFavorite = async () => {
        if (!auth.isAuthenticated) {
            alert("Please login to add favorites");
            return;
        }

        try {
            if (isFavorite) {
                await axios.delete(
                    `${process.env.REACT_APP_API_URL}/api/user/favorites/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${auth.token}`,
                        },
                    }
                );
                setIsFavorite(false);
            } else {
                await axios.post(
                    `${process.env.REACT_APP_API_URL}/api/user/favorites/${id}`,
                    {},
                    {
                        headers: {
                            Authorization: `Bearer ${auth.token}`,
                        },
                    }
                );
                setIsFavorite(true);
            }
        } catch (error) {
            console.error("Error toggling favorite:", error);
            alert("Failed to update favorites");
        }
    };

    return (
        <>
            <Grid item lg={4} xl={4} md={6} sm={6} xs={12}>
                <div className="product-card">
                    <div style={{ position: "relative" }}>
                        <h4 className="product-title">{name}</h4>
                        <IconButton
                            onClick={handleToggleFavorite}
                            style={{
                                position: "absolute",
                                top: 8,
                                right: 8,
                                color: isFavorite ? "#e74c3c" : "#888",
                                background: "rgba(255, 255, 255, 0.95)",
                                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
                                transition: "all 0.3s ease",
                            }}
                            className="favorite-icon-btn"
                            size="small"
                        >
                            {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                        </IconButton>
                    </div>
                    <img key={id} src={imageUrl} alt={name} className="product-img" />

                    <div className="card-footer">
                        <h4 className="product-category">
                            <span>Category : </span>
                            {category?.name}
                        </h4>
                        <h4 className="product-price">
                            <span>Price : </span> {price} TND
                        </h4>

                        <Button
                            className="add-to-cart-btn"
                            onClick={() => handleDispatchProduct(product)}
                            variant="contained"
                            color="secondary"
                            endIcon={<ShoppingCartIcon />}
                        >
                            Add
                        </Button>
                        <Button
                            className="more-info-btn mrl"
                            variant="outlined"
                            color="secondary"
                            onClick={handleClickOpenProdcutInfoDialog(
                                "paper",
                                product
                            )}
                        >
                            More info
                        </Button>
                    </div>
                    {/* product dialog info component*/}
                    <ProductInfoDialog
                        open={openProductinfoDialog}
                        handleClose={handleCloseProductInfoDialog}
                        scroll={scrollProductInfoDialog}
                        product={dialogData}
                    />
                </div>
            </Grid>
        </>
    );
};

export default Products;
