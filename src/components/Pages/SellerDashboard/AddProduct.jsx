import React, { useState, useEffect } from "react";
import axios from "axios";
import {
    TextField,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Paper,
    Box,
    Typography,
    Grid,
} from "@material-ui/core";
import { useSelector } from "react-redux";
import { useHistory } from "react-router-dom";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
    paper: {
        padding: "40px",
        width: "100%",
        maxWidth: "700px",
        borderRadius: "16px",
        boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
    },
    title: {
        fontWeight: 800,
        marginBottom: "30px",
        textAlign: "center",
        color: "#1a1a1a",
    },
    submitBtn: {
        backgroundColor: "#1a1a1a",
        color: "white",
        padding: "12px",
        borderRadius: "8px",
        fontWeight: 600,
        marginTop: "20px",
        "&:hover": {
            backgroundColor: "#333",
        },
    },
    formControl: {
        marginBottom: "20px",
    },
}));

const AddProduct = () => {
    const classes = useStyles();
    const auth = useSelector((state) => state.authReducer);
    const history = useHistory();
    const [categories, setCategories] = useState([]);
    const [product, setProduct] = useState({
        name: "",
        description: "",
        price: "",
        category: "", // Will hold the selected category ID
        imageUrl: "",
    });

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/categories`);
                setCategories(response.data);
                if (response.data.length > 0) {
                    setProduct(prev => ({ ...prev, category: response.data[0].id }));
                }
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };
        fetchCategories();
    }, []);

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(
                `${process.env.REACT_APP_API_URL}/api/products`,
                {
                    name: product.name,
                    description: product.description,
                    price: parseFloat(product.price),
                    categoryId: parseInt(product.category), // Send categoryId instead of category object
                    imageUrl: product.imageUrl,
                    sellerId: auth.user.id,
                },
                {
                    headers: {
                        Authorization: `Bearer ${auth.token}`,
                    },
                }
            );
            alert("Product added successfully!");
            setProduct({
                name: "",
                description: "",
                price: "",
                category: categories.length > 0 ? categories[0].id : "",
                imageUrl: "",
            });
        } catch (error) {
            console.error("Error adding product:", error);
            alert("Failed to add product");
        }
    };

    return (
        <Box display="flex" justifyContent="center" py={4}>
            <Paper elevation={0} className={classes.paper}>
                <Typography variant="h5" className={classes.title}>
                    Add New Product
                </Typography>
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Product Name"
                                name="name"
                                value={product.name}
                                onChange={handleChange}
                                variant="outlined"
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Price (TND)"
                                name="price"
                                type="number"
                                value={product.price}
                                onChange={handleChange}
                                variant="outlined"
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth variant="outlined">
                                <InputLabel>Category</InputLabel>
                                <Select
                                    name="category"
                                    value={product.category}
                                    onChange={handleChange}
                                    label="Category"
                                >
                                    {categories.map((cat) => (
                                        <MenuItem key={cat.id} value={cat.id}>
                                            {cat.name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Image URL"
                                name="imageUrl"
                                value={product.imageUrl}
                                onChange={handleChange}
                                variant="outlined"
                                required
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Description"
                                name="description"
                                value={product.description}
                                onChange={handleChange}
                                variant="outlined"
                                multiline
                                rows={4}
                            />
                        </Grid>
                    </Grid>

                    <Button
                        type="submit"
                        className={classes.submitBtn}
                        fullWidth
                    >
                        Add Product
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default AddProduct;
