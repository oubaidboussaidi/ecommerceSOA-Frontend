import React, { useRef, useState } from "react";
import { FormControl, Input, InputLabel, Box, Paper } from "@material-ui/core";
import { DoubleBtn } from "../../../Buttons";
import { Link, useHistory } from "react-router-dom";
import { useStyles } from "../style.js";
import MyButton from "../../../Buttons/Button";
import Alert from "@material-ui/lab/Alert";
import { useSelector, useDispatch } from "react-redux";
import { signupAction } from "../../../redux/actions/Actions";

const Signup = () => {
  const classes = useStyles();
  const history = useHistory();
  const dispatch = useDispatch();

  // Redux state
  const scSize = useSelector((state) => state.ScSizeReducer);
  const authState = useSelector((state) => state?.authReducer);

  // Input refs
  const firstNameRef = useRef();
  const lastNameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const passwordConfirmRef = useRef();

  // Local state
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (passwordRef.current.value !== passwordConfirmRef.current.value) {
      return setError("Passwords do not match!");
    }

    try {
      const result = await dispatch(
        signupAction(
          firstNameRef.current.value,
          lastNameRef.current.value,
          emailRef.current.value,
          passwordRef.current.value
        )
      );

      if (result.success) {
        setSuccess(
          "✅ Registration successful! Please check your email to verify your account."
        );

        // Clear fields
        firstNameRef.current.value = "";
        lastNameRef.current.value = "";
        emailRef.current.value = "";
        passwordRef.current.value = "";
        passwordConfirmRef.current.value = "";
      } else {
        setError(result.error || "Failed to create account!");
      }
    } catch (err) {
      setError("Failed to create account!");
    }
  };

  return (
    <div className={classes.container}>
      <form className={classes.form} onSubmit={handleSubmit}>
        <Paper elevation={3} className={classes.paper}>
          <Box>
            <h1>Signup</h1>
          </Box>

          {error && (
            <Alert
              className={classes.errorWrapper}
              variant="filled"
              severity="error"
            >
              {error}
            </Alert>
          )}

          {success && (
            <Alert
              variant="filled"
              severity="success"
              className={classes.successWrapper}
            >
              {success}
            </Alert>
          )}

          {authState?.error && !error && (
            <Alert
              className={classes.errorWrapper}
              variant="filled"
              severity="error"
            >
              {authState.error}
            </Alert>
          )}

          <Box className={classes.box}>
            <FormControl fullWidth>
              <InputLabel htmlFor="firstName">First Name</InputLabel>
              <Input inputRef={firstNameRef} id="firstName" required />
            </FormControl>
          </Box>

          <Box className={classes.box}>
            <FormControl fullWidth>
              <InputLabel htmlFor="lastName">Last Name</InputLabel>
              <Input inputRef={lastNameRef} id="lastName" required />
            </FormControl>
          </Box>

          <Box className={classes.box}>
            <FormControl fullWidth>
              <InputLabel htmlFor="email">Email</InputLabel>
              <Input inputRef={emailRef} id="email" type="email" required />
            </FormControl>
          </Box>

          <Box className={classes.box}>
            <FormControl fullWidth>
              <InputLabel htmlFor="password">Password</InputLabel>
              <Input inputRef={passwordRef} id="password" type="password" required />
            </FormControl>
          </Box>

          <Box className={classes.box}>
            <FormControl fullWidth>
              <InputLabel htmlFor="repPassword">Repeat Password</InputLabel>
              <Input
                inputRef={passwordConfirmRef}
                id="repPassword"
                type="password"
                required
              />
            </FormControl>
          </Box>

          <DoubleBtn
            type="submit"
            width="80%"
            mainText="Choose"
            onText="Register"
            offText="Login"
            offAction={() => history.push("/login")}
            disabled={authState?.loading}
          />

          {scSize.width < 960 && (
            <Link to="/login" className={classes.link}>
              <MyButton width="80%" noBoxShadow variant="outlined" mt={5}>
                Login
              </MyButton>
            </Link>
          )}
        </Paper>
      </form>
    </div>
  );
};

export default Signup;
