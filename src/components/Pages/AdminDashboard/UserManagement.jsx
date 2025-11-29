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
    Chip,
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
    roleChip: {
        fontWeight: 600,
        borderRadius: 8,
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

const UserManagement = () => {
    const classes = useStyles();
    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState("");
    const [roleFilter, setRoleFilter] = useState("ALL");
    const [sortBy, setSortBy] = useState("name");
    const [sortOrder, setSortOrder] = useState("asc");
    const auth = useSelector((state) => state.authReducer);

    const fetchUsers = async () => {
        try {
            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/api/admin/users`,
                {
                    headers: {
                        Authorization: `Bearer ${auth.token}`,
                    },
                }
            );
            setUsers(response.data);
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    };

    const handleDeleteUser = async (email) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            try {
                await axios.delete(
                    `${process.env.REACT_APP_API_URL}/api/admin/delete/${email}`,
                    {
                        headers: {
                            Authorization: `Bearer ${auth.token}`,
                        },
                    }
                );
                fetchUsers(); // Refresh list
            } catch (error) {
                console.error("Error deleting user:", error);
                alert("Failed to delete user");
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
        fetchUsers();
    }, []);

    const getRoleColor = (role) => {
        switch (role) {
            case "ADMIN": return "secondary";
            case "SELLER": return "primary";
            default: return "default";
        }
    };

    // Filter and sort users
    const filteredAndSortedUsers = users
        .filter(user => {
            const matchesSearch =
                user.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.email?.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesRole = roleFilter === "ALL" || user.role === roleFilter;

            return matchesSearch && matchesRole;
        })
        .sort((a, b) => {
            let compareValue = 0;

            switch (sortBy) {
                case "name":
                    const nameA = `${a.firstName} ${a.lastName}`.toLowerCase();
                    const nameB = `${b.firstName} ${b.lastName}`.toLowerCase();
                    compareValue = nameA.localeCompare(nameB);
                    break;
                case "email":
                    compareValue = a.email.localeCompare(b.email);
                    break;
                case "role":
                    compareValue = a.role.localeCompare(b.role);
                    break;
                default:
                    compareValue = 0;
            }

            return sortOrder === "asc" ? compareValue : -compareValue;
        });

    // Paginate users
    const paginatedUsers = filteredAndSortedUsers.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    return (
        <div>
            <Typography variant="h6" style={{ fontWeight: 700, marginBottom: 16 }}>
                User Management
            </Typography>

            {/* Filters and Search */}
            <Box className={classes.filterContainer}>
                <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} sm={6} md={4}>
                        <TextField
                            fullWidth
                            variant="outlined"
                            placeholder="Search by name or email..."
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
                                    Role
                                </Box>
                            </InputLabel>
                            <Select
                                value={roleFilter}
                                onChange={(e) => setRoleFilter(e.target.value)}
                                label="Role"
                            >
                                <MenuItem value="ALL">All Roles</MenuItem>
                                <MenuItem value="USER">User</MenuItem>
                                <MenuItem value="SELLER">Seller</MenuItem>
                                <MenuItem value="ADMIN">Admin</MenuItem>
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
                                <MenuItem value="email">Email</MenuItem>
                                <MenuItem value="role">Role</MenuItem>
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
                                <MenuItem value="asc">A → Z</MenuItem>
                                <MenuItem value="desc">Z → A</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </Box>

            <Typography variant="body2" color="textSecondary" style={{ marginTop: 12 }}>
                Showing {paginatedUsers.length} of {filteredAndSortedUsers.length} users
            </Typography>

            <TableContainer component={Paper} className={classes.tableContainer}>
                <Table aria-label="simple table">
                    <TableHead className={classes.tableHeader}>
                        <TableRow>
                            <TableCell className={classes.headerCell}>ID</TableCell>
                            <TableCell className={classes.headerCell}>Name</TableCell>
                            <TableCell className={classes.headerCell}>Email</TableCell>
                            <TableCell className={classes.headerCell}>Role</TableCell>
                            <TableCell align="right" className={classes.headerCell}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedUsers.map((user) => (
                            <TableRow key={user.id} className={classes.row}>
                                <TableCell component="th" scope="row">
                                    {user.id}
                                </TableCell>
                                <TableCell style={{ fontWeight: 500 }}>
                                    {user.firstName} {user.lastName}
                                </TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={user.role}
                                        color={getRoleColor(user.role)}
                                        size="small"
                                        className={classes.roleChip}
                                        variant={user.role === "USER" ? "outlined" : "default"}
                                    />
                                </TableCell>
                                <TableCell align="right">
                                    {user.role !== "ADMIN" && (
                                        <Tooltip title="Delete User">
                                            <IconButton
                                                aria-label="delete"
                                                onClick={() => handleDeleteUser(user.email)}
                                                className={classes.deleteBtn}
                                            >
                                                <DeleteIcon />
                                            </IconButton>
                                        </Tooltip>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <TablePagination
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    component="div"
                    count={filteredAndSortedUsers.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </TableContainer>
        </div>
    );
};

export default UserManagement;

