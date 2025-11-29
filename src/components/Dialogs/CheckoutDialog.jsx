import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Typography,
    makeStyles,
    CircularProgress
} from '@material-ui/core';
import { CheckCircle } from '@material-ui/icons';
import axios from 'axios';
import { useSelector } from 'react-redux';

const useStyles = makeStyles((theme) => ({
    dialog: {
        '& .MuiDialog-paper': {
            borderRadius: '16px',
            padding: '16px',
            minWidth: '400px'
        }
    },
    title: {
        fontWeight: 800,
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: '1px'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        marginTop: '16px'
    },
    submitBtn: {
        borderRadius: '50px',
        padding: '12px',
        fontWeight: 700,
        marginTop: '16px',
        backgroundColor: '#1a1a1a',
        color: 'white',
        '&:hover': {
            backgroundColor: '#333'
        }
    },
    successContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '32px',
        textAlign: 'center'
    },
    successIcon: {
        fontSize: '64px',
        color: '#4caf50',
        marginBottom: '16px'
    }
}));

const CheckoutDialog = ({ open, onClose, cartItems, total, onOrderSuccess }) => {
    const classes = useStyles();
    const auth = useSelector(state => state.authReducer);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({
        street: '',
        city: '',
        zipCode: '',
        country: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const orderData = {
                ...formData,
                items: cartItems.map(item => ({
                    productId: item.id,
                    quantity: item.count
                }))
            };

            await axios.post(
                `${process.env.REACT_APP_API_URL}/api/orders`,
                orderData,
                {
                    headers: { Authorization: `Bearer ${auth.token}` }
                }
            );

            setSuccess(true);
            setTimeout(() => {
                onOrderSuccess();
                onClose();
                setSuccess(false);
                setFormData({ street: '', city: '', zipCode: '', country: '' });
            }, 2000);

        } catch (error) {
            console.error("Order failed:", error);
            // Handle error (show toast, etc.)
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <Dialog open={open} onClose={() => { }} className={classes.dialog}>
                <div className={classes.successContainer}>
                    <CheckCircle className={classes.successIcon} />
                    <Typography variant="h5" style={{ fontWeight: 700 }}>
                        Order Placed!
                    </Typography>
                    <Typography variant="body1" color="textSecondary" style={{ marginTop: '8px' }}>
                        Thank you for your purchase.
                    </Typography>
                </div>
            </Dialog>
        );
    }

    return (
        <Dialog open={open} onClose={onClose} className={classes.dialog}>
            <DialogTitle disableTypography>
                <Typography variant="h5" className={classes.title}>
                    Checkout
                </Typography>
            </DialogTitle>
            <DialogContent>
                <Typography variant="body1" align="center" gutterBottom>
                    Total Amount: <strong>${total.toFixed(2)}</strong>
                </Typography>

                <form className={classes.form} onSubmit={handleSubmit}>
                    <TextField
                        label="Street Address"
                        name="street"
                        variant="outlined"
                        required
                        fullWidth
                        value={formData.street}
                        onChange={handleChange}
                    />
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <TextField
                            label="City"
                            name="city"
                            variant="outlined"
                            required
                            fullWidth
                            value={formData.city}
                            onChange={handleChange}
                        />
                        <TextField
                            label="Zip Code"
                            name="zipCode"
                            variant="outlined"
                            required
                            fullWidth
                            value={formData.zipCode}
                            onChange={handleChange}
                        />
                    </div>
                    <TextField
                        label="Country"
                        name="country"
                        variant="outlined"
                        required
                        fullWidth
                        value={formData.country}
                        onChange={handleChange}
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        className={classes.submitBtn}
                        disabled={loading}
                    >
                        {loading ? <CircularProgress size={24} color="inherit" /> : 'Place Order'}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default CheckoutDialog;
