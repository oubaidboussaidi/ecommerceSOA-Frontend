import React, { useState } from "react";
import { makeStyles, Button, IconButton, Typography, Divider, Grid, Paper, Fade } from "@material-ui/core";
import { Pagination } from "@material-ui/lab";
import { Add, Remove, Delete, ArrowBack } from "@material-ui/icons";
import { Link } from "react-router-dom";
import { CheckoutDialog } from "../../Dialogs";
import "./cart.scss";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "80px 20px 40px 20px",
        maxWidth: "1200px",
        margin: "0 auto",
        minHeight: "80vh",
    },
    title: {
        fontWeight: 800,
        marginBottom: "30px",
        textTransform: "uppercase",
        letterSpacing: "1px",
    },
    cartItem: {
        marginBottom: "20px",
        padding: "20px",
        borderRadius: "12px",
        backgroundColor: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        transition: "all 0.3s ease",
        "&:hover": {
            boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
        },
    },
    itemImage: {
        width: "100px",
        height: "100px",
        objectFit: "cover",
        borderRadius: "8px",
    },
    itemInfo: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        height: "100%",
    },
    itemName: {
        fontWeight: 700,
        fontSize: "1.1rem",
        marginBottom: "5px",
    },
    itemCategory: {
        color: "#888",
        fontSize: "0.9rem",
    },
    quantityControl: {
        display: "flex",
        alignItems: "center",
        border: "1px solid #eee",
        borderRadius: "50px",
        padding: "5px",
        width: "fit-content",
    },
    quantityBtn: {
        padding: "5px",
        color: "#1a1a1a",
    },
    quantityText: {
        margin: "0 15px",
        fontWeight: 600,
    },
    summaryPaper: {
        padding: "30px",
        borderRadius: "16px",
        backgroundColor: "#1a1a1a",
        color: "#fff",
        position: "sticky",
        top: "100px",
    },
    summaryRow: {
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "15px",
        fontSize: "1rem",
        color: "#ccc",
    },
    totalRow: {
        display: "flex",
        justifyContent: "space-between",
        marginTop: "20px",
        paddingTop: "20px",
        borderTop: "1px solid #333",
        fontWeight: 800,
        fontSize: "1.5rem",
        color: "#fff",
    },
    checkoutBtn: {
        width: "100%",
        marginTop: "30px",
        padding: "15px",
        borderRadius: "50px",
        backgroundColor: "#fff",
        color: "#1a1a1a",
        fontWeight: 700,
        textTransform: "uppercase",
        "&:hover": {
            backgroundColor: "#f0f0f0",
        },
    },
    emptyCart: {
        textAlign: "center",
        padding: "50px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    },
    continueBtn: {
        marginTop: "20px",
        color: "#1a1a1a",
        borderColor: "#1a1a1a",
    },
}));

const Cart = ({ cartArr, total, handleIncrease, handleDecrease, handleRemove, handleClearCart }) => {
    const classes = useStyles();
    const [page, setPage] = useState(1);
    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const itemsPerPage = 3;

    const handleChangePage = (event, value) => {
        setPage(value);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleOrderSuccess = () => {
        if (handleClearCart) handleClearCart();
        else window.location.reload();
    };

    // 👉 FIX: empty cart must be inside component, BEFORE the return
    if (!cartArr || cartArr.length === 0) {
        return (
            <div className={classes.root}>
                <div className={classes.emptyCart}>
                    <Typography variant="h4" style={{ fontWeight: 700, marginBottom: 20 }}>
                        Your cart is empty
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Looks like you haven't added anything to your cart yet.
                    </Typography>
                    <Button
                        variant="outlined"
                        component={Link}
                        to="/shop"
                        className={classes.continueBtn}
                        startIcon={<ArrowBack />}
                    >
                        Continue Shopping
                    </Button>
                </div>
            </div>
        );
    }

    // 👉 FIX: pagination values must be BEFORE the return
    const indexOfLastItem = page * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = cartArr.slice(indexOfFirstItem, indexOfLastItem);
    const count = Math.ceil(cartArr.length / itemsPerPage);

    return (
        <div className={classes.root}>
            <Typography variant="h4" className={classes.title}>
                Shopping Cart ({cartArr.length})
            </Typography>

            <Grid container spacing={4}>
                <Grid item xs={12} md={8}>
                    {currentItems.map((item) => (
                        <Fade in={true} key={item.id} timeout={300}>
                            <Paper className={classes.cartItem} elevation={0}>
                                <Grid container alignItems="center" spacing={2}>
                                    <Grid item xs={3} sm={2}>
                                        <img src={item.imageUrl} alt={item.title} className={classes.itemImage} />
                                    </Grid>
                                    <Grid item xs={9} sm={4}>
                                        <div className={classes.itemInfo}>
                                            <Typography className={classes.itemName}>{item.title}</Typography>
                                            <Typography className={classes.itemCategory}>
                                                {item.category?.name || item.category}
                                            </Typography>
                                        </div>
                                    </Grid>
                                    <Grid item xs={6} sm={3}>
                                        <div className={classes.quantityControl}>
                                            <IconButton size="small" onClick={() => handleDecrease(item)}>
                                                <Remove fontSize="small" />
                                            </IconButton>
                                            <span className={classes.quantityText}>{item.count}</span>
                                            <IconButton size="small" onClick={() => handleIncrease(item)}>
                                                <Add fontSize="small" />
                                            </IconButton>
                                        </div>
                                    </Grid>
                                    <Grid item xs={4} sm={2}>
                                        <Typography variant="h6" style={{ fontWeight: 700 }}>
                                            {(item.price * item.count).toFixed(2)} TND
                                        </Typography>
                                        <Typography variant="caption" color="textSecondary">
                                            {item.price} TND each
                                        </Typography>
                                    </Grid>
                                    <Grid item xs={2} sm={1}>
                                        <IconButton onClick={() => handleRemove(item)} style={{ color: "#ff4444" }}>
                                            <Delete />
                                        </IconButton>
                                    </Grid>
                                </Grid>
                            </Paper>
                        </Fade>
                    ))}

                    {cartArr.length > itemsPerPage && (
                        <div style={{ display: "flex", justifyContent: "center", marginTop: 30 }}>
                            <Pagination
                                count={count}
                                page={page}
                                onChange={handleChangePage}
                                size="large"
                                shape="rounded"
                            />
                        </div>
                    )}
                </Grid>

                <Grid item xs={12} md={4}>
                    <Paper className={classes.summaryPaper} elevation={10}>
                        <Typography variant="h5" style={{ fontWeight: 700, marginBottom: "30px" }}>
                            Order Summary
                        </Typography>

                        <div className={classes.summaryRow}>
                            <span>Subtotal</span>
                            <span>{total.toFixed(2)} TND</span>
                        </div>
                        <div className={classes.summaryRow}>
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div className={classes.summaryRow}>
                            <span>Taxes</span>
                            <span>Calculated at checkout</span>
                        </div>

                        <div className={classes.totalRow}>
                            <span>Total</span>
                            <span>{total.toFixed(2)} TND</span>
                        </div>

                        <Button
                            variant="contained"
                            className={classes.checkoutBtn}
                            onClick={() => setCheckoutOpen(true)}
                        >
                            Proceed to Checkout
                        </Button>
                    </Paper>
                </Grid>
            </Grid>

            <CheckoutDialog
                open={checkoutOpen}
                onClose={() => setCheckoutOpen(false)}
                cartItems={cartArr}
                total={total}
                onOrderSuccess={handleOrderSuccess}
            />
        </div>
    );
};
export default Cart;
