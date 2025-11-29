import React, { useRef, useState } from "react";
import { FormControl, Input, InputLabel, Box, Paper } from "@material-ui/core";
import { DoubleBtn } from "../../../Buttons";
import { Link, useHistory } from "react-router-dom";
import { useStyles } from "../style.js";
import { useSelector, useDispatch } from "react-redux";
import MyButton from "../../../Buttons/Button";
import Alert from "@material-ui/lab/Alert";
import { loginAction, googleLoginAction } from "../../../redux/actions/Actions";
import { GoogleLogin } from "@react-oauth/google";

const Login = () => {
    const classes = useStyles();
    const history = useHistory();
    const dispatch = useDispatch();

    const scSize = useSelector((state) => state?.ScSizeReducer);
    const authState = useSelector((state) => state?.authReducer);

    // Input refs
    const emailRef = useRef();
    const passwordRef = useRef();

    // Local state for error messages
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const email = emailRef.current.value;
        const password = passwordRef.current.value;

        try {
            const result = await dispatch(loginAction(email, password));

            if (result.success) {
                // Redirect to home page on successful login
                history.push("/");
            } else {
                // Display error message
                const errorMsg = result.error?.message || result.error || "Login failed. Please check your credentials.";
                setError(errorMsg);
            }
        } catch (err) {
            setError("An unexpected error occurred. Please try again.");
        }
    };

    // Handle Google Login Success
    const handleGoogleSuccess = async (credentialResponse) => {
        try {
            setError("");
            // The new library returns the ID token in credentialResponse.credential
            const token = credentialResponse.credential;
            const result = await dispatch(googleLoginAction(token));

            if (result.success) {
                history.push("/");
            } else {
                setError(result.error || "Google login failed");
            }
        } catch (err) {
            setError("Google login failed. Please try again.");
        }
    };

    // Handle Google Login Failure
    const handleGoogleFailure = () => {
        console.error("Google login failed");
        setError("Google login failed. Please try again.");
    };

    return (
        <>
            <div className={classes.container}>
                <form className={classes.form} onSubmit={handleSubmit}>
                    <Paper elevation={3} className={classes.paper}>
                        <Box>
                            <h1>Login</h1>
                        </Box>

                        {error && (
                            <Alert
                                className={classes.errorWrapper}
                                variant="filled"
                                severity="error"
                                color="error"
                            >
                                {error}
                            </Alert>
                        )}

                        {authState?.error && (
                            <Alert
                                className={classes.errorWrapper}
                                variant="filled"
                                severity="error"
                                color="error"
                            >
                                {authState.error}
                            </Alert>
                        )}

                        <Box className={classes.box}>
                            <FormControl fullWidth>
                                <InputLabel htmlFor="email">
                                    Email
                                </InputLabel>
                                <Input
                                    inputRef={emailRef}
                                    id="email"
                                    type="email"
                                    color="primary"
                                    required={true}
                                />
                            </FormControl>
                        </Box>
                        <Box className={classes.box}>
                            <FormControl fullWidth>
                                <InputLabel htmlFor="password">
                                    Password
                                </InputLabel>
                                <Input
                                    inputRef={passwordRef}
                                    id="password"
                                    type="password"
                                    required={true}
                                />
                            </FormControl>
                            <Box className={classes.forgotPasswordWrapper}>
                                <Link to="/forgot-password">
                                    Forgot Password ?
                                </Link>
                            </Box>
                        </Box>

                        <DoubleBtn
                            type="submit"
                            width="80%"
                            mainText="Choose"
                            onText="Login"
                            offText="Signup"
                            offAction={() => history.push("/signup")}
                            disabled={authState?.loading}
                        />

                        {/* Google Sign-In Button */}
                        <Box style={{ marginTop: '20px', width: '80%', margin: '20px auto', display: 'flex', justifyContent: 'center' }}>
                            <GoogleLogin
                                onSuccess={handleGoogleSuccess}
                                onError={handleGoogleFailure}
                                useOneTap
                            />
                        </Box>

                        {scSize.width < 960 && (
                            <Link to="/signup" className={classes.link}>
                                <MyButton
                                    width="80%"
                                    noBoxShadow
                                    variant="outlined"
                                    mt={5}
                                >
                                    Sign up
                                </MyButton>
                            </Link>
                        )}
                    </Paper>
                </form>
            </div>
        </>
    );
};

export default Login;
