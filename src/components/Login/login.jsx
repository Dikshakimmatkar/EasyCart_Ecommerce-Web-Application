import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../../axios";

const Login = () => {
  // Form state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [openDialog, setOpenDialog] = useState(false); // for register confirmation
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info",
  });
  const navigate = useNavigate();

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Send login request
      const response = await api.post("/auth/login", {
        username,
        password,
      });

      if (response.data.token) {
        const token = response.data.token;
        localStorage.setItem("token", token); // Save token

        //  Fetch user role
        const userInfo = await api.get("/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        localStorage.setItem("role", userInfo.data.role); // e.g., "ROLE_ADMIN" or "ROLE_USER"
        setSnackbar({
          open: true,
          message: "Login successful 🎉",
          severity: "success",
        });

        // Navigate to products page
        navigate("/products");
      }
    } catch (err) {
      console.error("Login error:", err.response?.data);
      const errorMessage = err.response?.data?.error;

      // Show appropriate messages based on error
      if (errorMessage === "User not found") {
        setOpenDialog(true); // open popup dialog
      } else if (errorMessage === "Invalid credentials") {
        setSnackbar({
          open: true,
          message: "Incorrect password. Please try again.",
          severity: "error",
        });
      } else if (errorMessage === "Username and password are required") {
        setSnackbar({
          open: true,
          message: "Please enter both username and password.",
          severity: "warning",
        });
      } else {
        setSnackbar({
          open: true,
          message: errorMessage || "Something went wrong.",
          severity: "error",
        });
      }
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://theoutsourcecompany.com/wp-content/uploads/2022/11/Online-Shopping-Websites-in-Pakistan-2.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        p: 2,
      }}
    >
      {/* Login form */}
      <Paper
        elevation={6}
        sx={{
          padding: 4,
          borderRadius: 3,
          width: { xs: "90%", sm: "400px" },
          backgroundColor: "rgba(255,255,255,0.95)",
        }}
      >
        <Typography variant="h4" fontWeight="bold" textAlign="center" mb={3}>
          Login
        </Typography>

        <Box
          component="form"
          onSubmit={handleLogin}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          {/* Username input */}
          <TextField
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            fullWidth
            required
          />
          {/* Password input */}
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            required
          />
          {/* Submit button */}
          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            sx={{
              borderRadius: 2,
              textTransform: "none",
              fontSize: "16px",
              fontWeight: "bold",
              backgroundColor: "#3b3fa8ff",
              "&:hover": { backgroundColor: "#2e3192" },
            }}
          >
            Login
          </Button>
        </Box>
      </Paper>

      {/* ✅ Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        PaperProps={{
          sx: {
            borderRadius: 2, // change this value for more/less roundness
            padding: 1,
           
          },
        }}
      >
        <DialogTitle>Account not found</DialogTitle>
        <DialogContent>Do you want to register?</DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button
            onClick={() => {
              setOpenDialog(false);
              navigate("/register");
            }}
            variant="contained"
            color="primary"
          >
            Register
          </Button>
        </DialogActions>
      </Dialog>

      {/* ✅ Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Login;
