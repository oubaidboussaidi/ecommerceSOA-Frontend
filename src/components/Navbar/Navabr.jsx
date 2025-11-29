import React, { useState } from "react";
import AppBar from "@material-ui/core/AppBar";
import Toolbar from "@material-ui/core/Toolbar";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";
import MenuIcon from "@material-ui/icons/Menu";
import PersonIcon from "@material-ui/icons/Person";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";
import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import LocalMallIcon from "@material-ui/icons/LocalMall";
import SecurityIcon from "@material-ui/icons/Security";
import StorefrontIcon from "@material-ui/icons/Storefront";
import { useStyles, StyledBadge } from "./style";
import { MobileMenuDialog, AboutDialog } from "../Dialogs";
import { Link } from "react-router-dom";

export default function MenuAppBar(props) {
    const {
        auth,
        cart,
        handleMenu,
        isMobile,
        openMobileMenu,
        handleClickOpenMobileMenu,
        handleCloseMobileMenu,
        isAuthenticated,
        handleLogout,
        currentUser,
        handleOpenProfile,
    } = props;
    const classes = useStyles();

    // About dialog state
    const [openAboutDialog, setOpenAboutDialog] = useState(false);

    const handleOpenAbout = () => {
        setOpenAboutDialog(true);
    };

    const handleCloseAbout = () => {
        setOpenAboutDialog(false);
    };

    return (
        <>
            {isMobile ? (
                <MobileNavabr
                    classes={classes}
                    handleMenu={handleMenu}
                    cart={cart}
                    handleClickOpenMobileMenu={handleClickOpenMobileMenu}
                    openMobileMenu={openMobileMenu}
                    handleCloseMobileMenu={handleCloseMobileMenu}
                    isAuthenticated={isAuthenticated}
                    handleLogout={handleLogout}
                    currentUser={currentUser}
                    handleOpenProfile={handleOpenProfile}
                    handleOpenAbout={handleOpenAbout}
                />
            ) : (
                <DesktopNavbar
                    classes={classes}
                    handleMenu={handleMenu}
                    cart={cart}
                    auth={auth}
                    isAuthenticated={isAuthenticated}
                    handleLogout={handleLogout}
                    currentUser={currentUser}
                    handleOpenProfile={handleOpenProfile}
                    handleOpenAbout={handleOpenAbout}
                />
            )}
            <AboutDialog open={openAboutDialog} onClose={handleCloseAbout} />
        </>
    );
}

export const MobileNavabr = (props) => {
    const {
        classes,
        handleMenu,
        cart,
        handleClickOpenMobileMenu,
        openMobileMenu,
        handleCloseMobileMenu,
    } = props;
    return (
        <div className={classes.root}>
            <AppBar position="fixed" className={classes.appBar}>
                <Toolbar>
                    <Typography variant="h5" className={classes.title}>
                        <Link to="/">
                            <img
                                src={""}
                                alt=""
                                className="logo"
                            />
                        </Link>
                    </Typography>
                    <IconButton
                        aria-label="account of current user"
                        aria-controls="menu-appbar"
                        aria-haspopup="true"
                        onClick={handleMenu}
                        color="inherit"
                    >
                        <Link to="/cart">
                            <StyledBadge badgeContent={cart} color="secondary" overlap="rectangular">
                                <LocalMallIcon />
                            </StyledBadge>
                        </Link>
                    </IconButton>

                    <IconButton
                        edge="start"
                        className={classes.menuButton}
                        color="inherit"
                        aria-label="menu"
                        onClick={handleClickOpenMobileMenu}
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>
            <MobileMenuDialog
                openMobileMenu={openMobileMenu}
                handleClickOpenMobileMenu={handleClickOpenMobileMenu}
                handleCloseMobileMenu={handleCloseMobileMenu}
            />
        </div>
    );
};

export const DesktopNavbar = (props) => {
    const { classes, handleMenu, cart, auth, isAuthenticated, handleLogout, currentUser, handleOpenProfile, handleOpenAbout } = props;

    // Get display name from user
    const displayName = currentUser?.firstName || currentUser?.email?.split('@')[0] || 'User';

    return (
        <div className={classes.root}>
            <AppBar position="fixed" className={classes.appBar}>
                <Toolbar>
                    <Typography variant="h6" className={classes.title}>
                        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
                            <img
                                src={process.env.PUBLIC_URL + '/lebsaLOGO.png'}
                                alt="Lebsa+ Logo"
                                style={{
                                    width: '70px',
                                    height: '70px',
                                    objectFit: 'contain'
                                }}
                            />
                          <span style={{
    fontSize: '1.8rem',
    fontWeight: 500,
    letterSpacing: '1px',
    color: 'white',
   fontFamily: '"Alex Brush", cursive'
}}>

                                Lebsa+
                            </span>
                        </Link>
                    </Typography>

                    <ul className="nav-links">
                        <li>
                            <Link to="/">home</Link>
                        </li>
                        <li>
                            <Link to="/shop">shop</Link>
                        </li>
                        <li>
                            <Link to="#" onClick={(e) => { e.preventDefault(); handleOpenAbout(); }}>
                                about
                            </Link>
                        </li>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        {isAuthenticated && currentUser?.role === "ADMIN" && (
                            <li className="dashboard-link admin-link">
                                <Link to="/admin-dashboard" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                    <SecurityIcon style={{ fontSize: "1.1rem" }} />
                                    <span>Admin</span>
                                </Link>
                            </li>
                        )}
                        {isAuthenticated && currentUser?.role === "SELLER" && (
                            <li className="dashboard-link seller-link">
                                <Link to="/seller-dashboard" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                    <StorefrontIcon style={{ fontSize: "1.1rem" }} />
                                    <span>Seller</span>
                                </Link>
                            </li>
                        )}
                    </ul>
                    {auth && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            {/* Cart Icon - moved first with more spacing */}
                            <IconButton
                                aria-label="shopping cart"
                                aria-controls="menu-appbar"
                                aria-haspopup="true"
                                onClick={handleMenu}
                                color="inherit"
                                style={{ marginRight: '20px' }}
                            >
                                <Link to="/cart">
                                    <StyledBadge
                                        badgeContent={cart}
                                        color="secondary"
                                        overlap="rectangular"
                                    >
                                        <LocalMallIcon />
                                    </StyledBadge>
                                </Link>
                            </IconButton>

                            {isAuthenticated ? (
                                <>
                                    {/* Profile Icon - Clickable */}
                                    <IconButton
                                        onClick={handleOpenProfile}
                                        color="inherit"
                                        title="My Profile"
                                    >
                                        <AccountCircleIcon
                                            style={{
                                                fontSize: '2rem',
                                                color: 'white'
                                            }}
                                        />
                                    </IconButton>
                                    {/* Username - Clickable */}
                                    <Typography
                                        variant="body1"
                                        onClick={handleOpenProfile}
                                        style={{
                                            marginRight: '10px',
                                            color: 'white',
                                            fontWeight: 500,
                                            cursor: 'pointer',
                                            userSelect: 'none'
                                        }}
                                        title="Click to edit profile"
                                    >
                                        {displayName}
                                    </Typography>
                                    {/* Logout Button */}
                                    <IconButton
                                        aria-label="logout"
                                        onClick={handleLogout}
                                        color="inherit"
                                        title="Logout"
                                    >
                                        <ExitToAppIcon />
                                    </IconButton>
                                </>
                            ) : (
                                <Link to="/login">
                                    <IconButton
                                        aria-label="account of current user"
                                        aria-controls="menu-appbar"
                                        aria-haspopup="true"
                                        onClick={handleMenu}
                                        color="inherit"
                                    >
                                        <PersonIcon />
                                    </IconButton>
                                </Link>
                            )}
                        </div>
                    )}
                </Toolbar>
            </AppBar>
        </div>
    );
};
