import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton,
    Typography,
    Box,
    Divider,
} from "@material-ui/core";
import { Close } from "@material-ui/icons";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
    dialog: {
        "& .MuiDialog-paper": {
            borderRadius: "16px",
            maxWidth: "600px",
            width: "100%",
        },
    },
    dialogTitle: {
        backgroundColor: "#1a1a1a",
        color: "#fff",
        padding: "24px 32px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    },
    closeButton: {
        color: "#fff",
        "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.1)",
        },
    },
    dialogContent: {
        padding: "32px",
        backgroundColor: "#fff",
    },
    section: {
        marginBottom: "24px",
    },
    sectionTitle: {
        fontWeight: 700,
        fontSize: "1.2rem",
        marginBottom: "12px",
        color: "#1a1a1a",
    },
    sectionText: {
        color: "#555",
        lineHeight: 1.8,
        fontSize: "0.95rem",
    },
    featureList: {
        listStyle: "none",
        padding: 0,
        margin: 0,
        "& li": {
            padding: "8px 0",
            paddingLeft: "24px",
            position: "relative",
            color: "#555",
            "&:before": {
                content: '"✓"',
                position: "absolute",
                left: 0,
                color: "#1a1a1a",
                fontWeight: 700,
            },
        },
    },
    divider: {
        margin: "24px 0",
        backgroundColor: "#eee",
    },
    footer: {
        marginTop: "24px",
        padding: "16px",
        backgroundColor: "#f8f8f8",
        borderRadius: "8px",
        textAlign: "center",
    },
}));

const AboutDialog = ({ open, onClose }) => {
    const classes = useStyles();

    return (
        <Dialog
            open={open}
            onClose={onClose}
            className={classes.dialog}
            maxWidth="md"
        >
            <DialogTitle className={classes.dialogTitle} disableTypography>
                <Typography variant="h5" style={{ fontWeight: 700 }}>
                    About Us
                </Typography>
                <IconButton
                    aria-label="close"
                    onClick={onClose}
                    className={classes.closeButton}
                >
                    <Close />
                </IconButton>
            </DialogTitle>
            <DialogContent className={classes.dialogContent}>
                <Box className={classes.section}>
                    <Typography className={classes.sectionTitle}>
                        Welcome to Lebsa+
                    </Typography>
                    <Typography className={classes.sectionText}>
                        Your ultimate destination for fashion shopping! We bring you the latest
                        trends and timeless classics, all in one place. Shop with confidence
                        and style.
                    </Typography>
                </Box>

                <Divider className={classes.divider} />

                <Box className={classes.section}>
                    <Typography className={classes.sectionTitle}>
                        Why Shop With Us?
                    </Typography>
                    <ul className={classes.featureList}>
                        <li>Easy and secure shopping experience</li>
                        <li>Quick login with your Google account</li>
                        <li>Save your favorite items for later</li>
                        <li>Shop on any device - phone, tablet, or computer</li>
                        <li>Discover trending products loved by others</li>
                        <li>Beautiful and easy-to-use design</li>
                    </ul>
                </Box>

                <Divider className={classes.divider} />

                <Box className={classes.section}>
                    <Typography className={classes.sectionTitle}>
                        Our Mission
                    </Typography>
                    <Typography className={classes.sectionText}>
                        We're here to make your shopping experience simple, enjoyable, and
                        rewarding. Find what you love, save what catches your eye, and shop
                        with ease!
                    </Typography>
                </Box>

                <Box className={classes.footer}>
                    <Typography
                        variant="body2"
                        style={{ color: "#888", fontWeight: 500 }}
                    >
                        © 2025 - Oubaid Allah Boussaidi & Yassine Ben Hamad
                    </Typography>
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default AboutDialog;
