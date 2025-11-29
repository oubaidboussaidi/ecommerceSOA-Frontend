import React, { useState } from "react";
import { Paper, Tabs, Tab, Box, Typography } from "@material-ui/core";
import UserManagement from "./UserManagement";
import ProductManagement from "./ProductManagement";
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

const AdminDashboard = () => {
    const classes = useStyles();
    const [value, setValue] = useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <div className={classes.container} style={{ marginTop: "100px", padding: "20px" }}>
            <Paper elevation={3}>
                <Typography variant="h4" style={{ padding: "20px", textAlign: "center" }}>
                    Admin Dashboard
                </Typography>
                <Tabs
                    value={value}
                    onChange={handleChange}
                    indicatorColor="primary"
                    textColor="primary"
                    centered
                >
                    <Tab label="User Management" />
                    <Tab label="Product Management" />
                </Tabs>
                <TabPanel value={value} index={0}>
                    <UserManagement />
                </TabPanel>
                <TabPanel value={value} index={1}>
                    <ProductManagement />
                </TabPanel>
            </Paper>
        </div>
    );
};

export default AdminDashboard;
