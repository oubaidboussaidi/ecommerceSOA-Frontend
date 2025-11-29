import React, { useEffect, useRef } from "react";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import { Divider, Typography } from "@material-ui/core";

const useStyles = makeStyles((theme) => ({
    dialog: {
        "& .MuiDialog-paper": {
            borderRadius: 16,
            maxWidth: 600,
        },
    },
    title: {
        padding: "24px 24px 16px",
        "& h2": {
            fontSize: 24,
            fontWeight: 700,
            color: "#1a1a1a",
        },
    },
    content: {
        padding: "0 24px 24px",
    },
    imageContainer: {
        width: "100%",
        marginBottom: 20,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: "#f8f8f8",
    },
    image: {
        width: "100%",
        height: "auto",
        maxHeight: 400,
        objectFit: "cover",
    },
    infoSection: {
        marginBottom: 16,
    },
    label: {
        fontSize: 12,
        fontWeight: 600,
        color: "#666",
        textTransform: "uppercase",
        letterSpacing: "0.5px",
        marginBottom: 8,
    },
    value: {
        fontSize: 16,
        color: "#1a1a1a",
        lineHeight: 1.6,
    },
    price: {
        fontSize: 28,
        fontWeight: 700,
        color: "#1a1a1a",
    },
    actions: {
        padding: "16px 24px",
        borderTop: "1px solid #f0f0f0",
    },
    closeButton: {
        background: "#1a1a1a",
        color: "white",
        borderRadius: 8,
        padding: "10px 24px",
        textTransform: "none",
        fontWeight: 600,
        "&:hover": {
            background: "#333",
        },
    },
}));

export default function ProductInfoDialog(props) {
    const classes = useStyles();
    const { open, handleClose, scroll } = props;
    const { name, description, imageUrl, price, category } = props.product;

    const descriptionElementRef = useRef(null);
    useEffect(() => {
        if (open) {
            const { current: descriptionElement } = descriptionElementRef;
            if (descriptionElement !== null) {
                descriptionElement.focus();
            }
        }
    }, [open]);

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            scroll={scroll}
            className={classes.dialog}
            aria-labelledby="scroll-dialog-title"
            aria-describedby="scroll-dialog-description"
        >
            <DialogTitle id="scroll-dialog-title" className={classes.title}>
                {name}
            </DialogTitle>
            <DialogContent className={classes.content}>
                {imageUrl && (
                    <div className={classes.imageContainer}>
                        <img src={imageUrl} alt={name} className={classes.image} />
                    </div>
                )}

                {category && (
                    <div className={classes.infoSection}>
                        <Typography className={classes.label}>Category</Typography>
                        <Typography className={classes.value}>{category?.name}</Typography>
                    </div>
                )}

                {price && (
                    <div className={classes.infoSection}>
                        <Typography className={classes.label}>Price</Typography>
                        <Typography className={classes.price}>{price} TND</Typography>
                    </div>
                )}

                {description && (
                    <div className={classes.infoSection}>
                        <Typography className={classes.label}>Description</Typography>
                        <Typography
                            className={classes.value}
                            ref={descriptionElementRef}
                            tabIndex={-1}
                        >
                            {description}
                        </Typography>
                    </div>
                )}
            </DialogContent>
            <DialogActions className={classes.actions}>
                <Button onClick={handleClose} className={classes.closeButton}>
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
}
