import React, { useState } from "react";
import { Paper, Tabs, Tab, Box, Typography } from "@material-ui/core";
import AddProduct from "./AddProduct";
import ProductManagement from "../AdminDashboard/ProductManagement"; // Reuse product list
import { useStyles } from "../../Navbar/style";

function TabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box p={3}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}

const SellerDashboard = () => {
    const classes = useStyles();
    const [value, setValue] = useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <div className={classes.container} style={{ marginTop: "100px", padding: "20px" }}>
            <Paper elevation={3}>
                <Typography variant="h4" style={{ padding: "20px", textAlign: "center" }}>
                    Seller Dashboard
                </Typography>
                <Tabs
                    value={value}
                    onChange={handleChange}
                    indicatorColor="primary"
                    textColor="primary"
                    centered
                >
                    <Tab label="Add Product" />
                    <Tab label="My Products" />
                </Tabs>
                <TabPanel value={value} index={0}>
                    <AddProduct />
                </TabPanel>
                <TabPanel value={value} index={1}>
                    <ProductManagement />
                </TabPanel>
            </Paper>
        </div>
    );
};

export default SellerDashboard;
