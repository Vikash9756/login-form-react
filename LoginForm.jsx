import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert
} from "@mui/material";

const LoginForm = () => {
  // React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  // State management
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // Submit function
  const onSubmit = (data) => {
    setLoading(true);
    setMessage(null);

    // Fake API call
    setTimeout(() => {
      if (
        data.email === "admin@example.com" &&
        data.password === "123456"
      ) {
        setMessage({ type: "success", text: "Login Successful!" });
      } else {
        setMessage({ type: "error", text: "Invalid Credentials" });
      }
      setLoading(false);
    }, 2000);
  };

  return (
    <Card sx={{ maxWidth: 400, margin: "auto", mt: 10 }}>
      <CardContent>
        <Typography variant="h5">Login</Typography>

        {/* Alert Message */}
        {message && (
          <Alert severity={message.type} sx={{ mt: 2 }}>
            {message.text}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <TextField
            fullWidth
            label="Email"
            margin="normal"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email"
              }
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          {/* Password */}
          <TextField
            fullWidth
            type="password"
            label="Password"
            margin="normal"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Minimum 6 characters"
              }
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          {/* Button */}
          <Button
            fullWidth
            variant="contained"
            type="submit"
            sx={{ mt: 2 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : "Login"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default LoginForm;