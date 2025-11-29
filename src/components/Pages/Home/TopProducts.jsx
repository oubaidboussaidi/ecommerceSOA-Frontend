import React, { useState, useEffect } from "react";
import axios from "axios";
import { makeStyles } from "@material-ui/core/styles";
import { Typography, Card, CardContent, CardMedia, IconButton, Button } from "@material-ui/core";
import { ChevronLeft, ChevronRight, Favorite, Storefront } from "@material-ui/icons";
import { Link } from "react-router-dom";

const useStyles = makeStyles((theme) => ({
    container: {
        backgroundColor: "#1a1a1a",
        padding: "60px 20px",
        margin: "40px 0",
    },
    title: {
        color: "white",
        textAlign: "center",
        marginBottom: 50,
        fontWeight: 800,
        fontSize: 36,
        letterSpacing: "-1px",
        textTransform: "uppercase",
    },
    carouselWrapper: {
        position: "relative",
        maxWidth: 1100,
        margin: "0 auto",
    },
    card: {
        backgroundColor: "white",
        borderRadius: 24,
        overflow: "hidden",
        maxWidth: 900,
        margin: "0 auto",
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        border: "none",
        display: "flex",
        flexDirection: "column",
        [theme.breakpoints.up("md")]: {
            flexDirection: "row",
            height: 450,
        },
    },
    media: {
        height: 300,
        width: "100%",
        objectFit: "cover",
        [theme.breakpoints.up("md")]: {
            height: "100%",
            width: "55%",
        },
        transition: "transform 0.5s ease",
        "&:hover": {
            transform: "scale(1.05)",
        },
    },
    content: {
        padding: "40px !important",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        flex: 1,
        backgroundColor: "#fff",
        position: "relative",
    },
    productName: {
        fontSize: 32,
        fontWeight: 800,
        color: "#1a1a1a",
        marginBottom: 12,
        lineHeight: 1.1,
        letterSpacing: "-0.5px",
    },
    productPrice: {
        fontSize: 28,
        fontWeight: 600,
        color: "#1a1a1a",
        marginBottom: 24,
    },
    favoriteInfo: {
        display: "flex",
        alignItems: "center",
        color: "#666",
        fontSize: 15,
        fontWeight: 500,
        marginBottom: 32,
        "& svg": {
            marginRight: 8,
            color: "#ff4081",
            fontSize: 20,
        },
    },
    shopButton: {
        backgroundColor: "#1a1a1a",
        color: "white",
        padding: "14px 36px",
        borderRadius: 50,
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "1px",
        fontSize: 14,
        marginTop: "auto",
        alignSelf: "flex-start",
        boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        transition: "all 0.3s ease",
        "&:hover": {
            backgroundColor: "#333",
            transform: "translateY(-2px)",
            boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
        },
    },
    navButton: {
        position: "absolute",
        top: "50%",
        transform: "translateY(-50%)",
        backgroundColor: "white",
        color: "#1a1a1a",
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        zIndex: 2,
        width: 48,
        height: 48,
        "&:hover": {
            backgroundColor: "#f8f8f8",
            transform: "translateY(-50%) scale(1.1)",
        },
    },
    leftButton: {
        left: -24,
    },
    rightButton: {
        right: -24,
    },
}));

const TopProducts = () => {
    const classes = useStyles();
    const [products, setProducts] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTopProducts();
    }, []);

    useEffect(() => {
        if (products.length > 0) {
            const interval = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % products.length);
            }, 5000);

            return () => clearInterval(interval);
        }
    }, [products.length]);

    const fetchTopProducts = async () => {
        try {
            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/api/products/top-favorited?limit=3`
            );
            setProducts(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching top products:", error);
            setLoading(false);
        }
    };

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % products.length);
    };

    if (loading || products.length === 0) {
        return null;
    }

    const currentProduct = products[currentIndex];

    return (
        <div className={classes.container}>
            <Typography variant="h3" className={classes.title}>
                Trending Now
            </Typography>

            <div className={classes.carouselWrapper}>
                {products.length > 1 && (
                    <>
                        <IconButton
                            className={`${classes.navButton} ${classes.leftButton}`}
                            onClick={handlePrev}
                        >
                            <ChevronLeft />
                        </IconButton>
                        <IconButton
                            className={`${classes.navButton} ${classes.rightButton}`}
                            onClick={handleNext}
                        >
                            <ChevronRight />
                        </IconButton>
                    </>
                )}

                <Card className={classes.card}>
                    <div style={{ width: '100%', height: '100%', overflow: 'hidden', flex: '0 0 55%' }}>
                        <CardMedia
                            component="img"
                            className={classes.media}
                            image={currentProduct.product.imageUrl}
                            alt={currentProduct.product.name}
                        />
                    </div>
                    <CardContent className={classes.content}>
                        <div>
                            <Typography className={classes.productName}>
                                {currentProduct.product.name}
                            </Typography>
                            <Typography className={classes.productPrice}>
                                {currentProduct.product.price} TND
                            </Typography>
                            <div className={classes.favoriteInfo}>
                                <Favorite />
                                <span>
                                    {currentProduct.favoriteCount} people love this
                                </span>
                            </div>
                        </div>

                        <Button
                            component={Link}
                            to="/shop"
                            className={classes.shopButton}
                            endIcon={<Storefront />}
                        >
                            Shop This Look
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default TopProducts;
