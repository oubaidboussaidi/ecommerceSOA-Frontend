import React, { useState, useEffect } from "react";
import ProductsContainer from "./components/Products";
import "./shop.scss";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { Grid, Paper, List, ListItem, ListItemText, Typography, Fab } from "@material-ui/core";
import { Add } from "@material-ui/icons";
import { makeStyles } from "@material-ui/core/styles";
import { useSelector } from "react-redux";

const useStyles = makeStyles((theme) => ({
    selectedCategory: {
        backgroundColor: "#1a1a1a !important",
        color: "white !important",
        borderRadius: "8px",
        margin: "4px 20px 4px 8px", // Increased right margin for "less space in the right" effect
        "& .MuiListItemText-primary": {
            color: "white",
            fontWeight: 600,
        },
        "&:hover": {
            backgroundColor: "#333 !important",
        },
    },
    categoryItem: {
        margin: "4px 8px",
        borderRadius: "8px",
        transition: "all 0.2s ease",
        "&:hover": {
            backgroundColor: "#f5f5f5",
        },
    },
    categoryPaper: {
        borderRadius: "12px",
        border: "1px solid #f0f0f0",
    },
    fab: {
        position: "fixed",
        bottom: 32,
        right: 32,
        backgroundColor: "#1a1a1a",
        color: "white",
        "&:hover": {
            backgroundColor: "#333",
        },
    },
}));

const Shop = () => {
    const classes = useStyles();
    const { category } = useParams();
    const [categories, setCategories] = useState([]);
    const auth = useSelector((state) => state.authReducer);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/categories`);
                setCategories(response.data);
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };
        fetchCategories();
    }, []);

    return (
        <div className="shop-container" style={{ padding: "20px", marginTop: "80px" }}>
            <Grid container spacing={3}>
                {/* Sidebar */}
                <Grid item xs={12} md={3}>
                    <Paper elevation={3} style={{ padding: "10px" }} className={classes.categoryPaper}>
                        <Typography variant="h6" gutterBottom style={{ padding: "10px", fontWeight: 700, color: "#1a1a1a" }}>
                            Categories
                        </Typography>
                        <List component="nav">
                            <ListItem
                                button
                                component={Link}
                                to="/shop"
                                className={!category ? classes.selectedCategory : classes.categoryItem}
                            >
                                <ListItemText primary="All Products" />
                            </ListItem>
                            {categories.map((cat) => (
                                <ListItem
                                    button
                                    component={Link}
                                    to={`/shop/${cat.id}`}
                                    key={cat.id}
                                    className={category === String(cat.id) ? classes.selectedCategory : classes.categoryItem}
                                >
                                    <ListItemText primary={cat.name} />
                                </ListItem>
                            ))}
                        </List>
                    </Paper>
                </Grid>

                {/* Products */}
                <Grid item xs={12} md={9}>
                    <ProductsContainer category={category} />
                </Grid>
            </Grid>

            {/* Seller FAB */}
            {auth.isAuthenticated && auth.user?.role === "SELLER" && (
                <Fab
                    className={classes.fab}
                    component={Link}
                    to="/seller-dashboard"
                    aria-label="create product"
                >
                    <Add />
                </Fab>
            )}
        </div>
    );
};

export default Shop;
