import React, { useState, useEffect } from "react";
import axios from "axios";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton,
    Typography,
    Tooltip,
    TablePagination,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    InputAdornment,
    Box,
    Grid,
} from "@material-ui/core";
import DeleteIcon from "@material-ui/icons/Delete";
import SearchIcon from "@material-ui/icons/Search";
import FilterListIcon from "@material-ui/icons/FilterList";
import SortIcon from "@material-ui/icons/Sort";
import { useSelector } from "react-redux";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
    tableContainer: {
        borderRadius: 12,
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        marginTop: 20,
    },
    tableHeader: {
        backgroundColor: "#1a1a1a",
    },
    headerCell: {
        color: "white",
        fontWeight: 600,
    },
    row: {
        "&:hover": {
            backgroundColor: "#f9f9f9",
        },
    },
    deleteBtn: {
        color: "#333",
        transition: "all 0.2s",
        "&:hover": {
            color: "#ff4444",
            backgroundColor: "rgba(255, 68, 68, 0.1)",
        },
    },
    productImage: {
        width: "50px",
        height: "50px",
        objectFit: "cover",
        borderRadius: "8px",
        border: "1px solid #eee",
    },
    filterContainer: {
        marginTop: 20,
        padding: "20px",
        backgroundColor: "#f9f9f9",
        borderRadius: 12,
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    },
    searchField: {
        backgroundColor: "white",
        borderRadius: 8,
    },
}));

const ProductManagement = () => {
    const classes = useStyles();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("ALL");
    const [sortBy, setSortBy] = useState("name");
    const [sortOrder, setSortOrder] = useState("asc");
    const auth = useSelector((state) => state.authReducer);

    const fetchProducts = async () => {
        try {
            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/api/products`
            );
            setProducts(response.data);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/api/categories`
            );
            setCategories(response.data);
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    const handleDeleteProduct = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await axios.delete(
                    `${process.env.REACT_APP_API_URL}/api/products/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${auth.token}`,
                        },
                    }
                );
                fetchProducts(); // Refresh list
            } catch (error) {
                console.error("Error deleting product:", error);
                alert("Failed to delete product");
            }
        }
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    // Filter and sort products
    const filteredAndSortedProducts = products
        .filter(product => {
            const matchesSearch =
                product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description?.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategory =
                categoryFilter === "ALL" ||
                product.category?.id === parseInt(categoryFilter);

            return matchesSearch && matchesCategory;
        })
        .sort((a, b) => {
            let compareValue = 0;

            switch (sortBy) {
                case "name":
                    compareValue = a.name.toLowerCase().localeCompare(b.name.toLowerCase());
                    break;
                case "price":
                    compareValue = a.price - b.price;
                    break;
                case "category":
                    const catA = a.category?.name || "";
                    const catB = b.category?.name || "";
                    compareValue = catA.localeCompare(catB);
                    break;
                default:
                    compareValue = 0;
            }

            return sortOrder === "asc" ? compareValue : -compareValue;
        });

    // Paginate products
    const paginatedProducts = filteredAndSortedProducts.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    return (
        <div>
            <Typography variant="h6" style={{ fontWeight: 700, marginBottom: 16 }}>
                Product Management
            </Typography>

            {/* Filters and Search */}
            <Box className={classes.filterContainer}>
                <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} sm={6} md={4}>
                        <TextField
                            fullWidth
                            variant="outlined"
                            placeholder="Search by product name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className={classes.searchField}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon color="action" />
                                    </InputAdornment>
                                ),
                            }}
                            size="small"
                        />
                    </Grid>
                    <Grid item xs={12} sm={3} md={3}>
                        <FormControl fullWidth variant="outlined" size="small" className={classes.searchField}>
                            <InputLabel>
                                <Box display="flex" alignItems="center">
                                    <FilterListIcon fontSize="small" style={{ marginRight: 4 }} />
                                    Category
                                </Box>
                            </InputLabel>
                            <Select
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                                label="Category"
                            >
                                <MenuItem value="ALL">All Categories</MenuItem>
                                {categories.map((cat) => (
                                    <MenuItem key={cat.id} value={cat.id.toString()}>
                                        {cat.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={3} md={3}>
                        <FormControl fullWidth variant="outlined" size="small" className={classes.searchField}>
                            <InputLabel>
                                <Box display="flex" alignItems="center">
                                    <SortIcon fontSize="small" style={{ marginRight: 4 }} />
                                    Sort By
                                </Box>
                            </InputLabel>
                            <Select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                label="Sort By"
                            >
                                <MenuItem value="name">Name</MenuItem>
                                <MenuItem value="price">Price</MenuItem>
                                <MenuItem value="category">Category</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={12} md={2}>
                        <FormControl fullWidth variant="outlined" size="small" className={classes.searchField}>
                            <InputLabel>Order</InputLabel>
                            <Select
                                value={sortOrder}
                                onChange={(e) => setSortOrder(e.target.value)}
                                label="Order"
                            >
                                <MenuItem value="asc">{sortBy === "price" ? "Low → High" : "A → Z"}</MenuItem>
                                <MenuItem value="desc">{sortBy === "price" ? "High → Low" : "Z → A"}</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </Box>

            <Typography variant="body2" color="textSecondary" style={{ marginTop: 12 }}>
                Showing {paginatedProducts.length} of {filteredAndSortedProducts.length} products
            </Typography>

            <TableContainer component={Paper} className={classes.tableContainer}>
                <Table aria-label="simple table">
                    <TableHead className={classes.tableHeader}>
                        <TableRow>
                            <TableCell className={classes.headerCell}>ID</TableCell>
                            <TableCell className={classes.headerCell}>Image</TableCell>
                            <TableCell className={classes.headerCell}>Name</TableCell>
                            <TableCell className={classes.headerCell}>Price</TableCell>
                            <TableCell className={classes.headerCell}>Category</TableCell>
                            <TableCell align="right" className={classes.headerCell}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedProducts.map((product) => (
                            <TableRow key={product.id} className={classes.row}>
                                <TableCell component="th" scope="row">
                                    {product.id}
                                </TableCell>
                                <TableCell>
                                    <img
                                        src={product.imageUrl}
                                        alt={product.name}
                                        className={classes.productImage}
                                    />
                                </TableCell>
                                <TableCell style={{ fontWeight: 500 }}>{product.name}</TableCell>
                                <TableCell>{product.price} TND</TableCell>
                                <TableCell>
                                    <span style={{
                                        backgroundColor: "#f0f0f0",
                                        padding: "4px 8px",
                                        borderRadius: "4px",
                                        fontSize: "0.85rem"
                                    }}>
                                        {product.category?.name}
                                    </span>
                                </TableCell>
                                <TableCell align="right">
                                    <Tooltip title="Delete Product">
                                        <IconButton
                                            aria-label="delete"
                                            onClick={() => handleDeleteProduct(product.id)}
                                            className={classes.deleteBtn}
                                        >
                                            <DeleteIcon />
                                        </IconButton>
                                    </Tooltip>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <TablePagination
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    component="div"
                    count={filteredAndSortedProducts.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </TableContainer>
        </div>
    );
};

export default ProductManagement;

