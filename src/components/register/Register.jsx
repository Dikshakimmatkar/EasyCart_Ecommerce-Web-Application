import React, { useState } from "react";
import { Box, TextField, Button, Typography, Paper, Link } from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../../axios";

const Register = () => {
  const [username, setUsername] = useState(""); // Username state
  const [email, setEmail] = useState(""); // Email state
  const [password, setPassword] = useState(""); // Password state
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState(""); // Address state
  const navigate = useNavigate(); // For navigation

  // Handle registration form submit
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/auth/register", {
        username,
        email,
        password,
        phone,
        address,
      });
      if (response.data.username) {
        alert("Welcome to EasyCart 🎉 Registration Successful!");
        navigate("/"); // Navigate to login page after success
      }
    } catch (err) {
      console.error("Registration error:", err.response?.data);
      const errorMessage = err.response?.data?.error || "Something went wrong";
      alert("Registration failed: " +errorMessage); // Show error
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
        p: { xs: 2, sm: 3 }, // responsive padding
      }}
    >
      <Paper
        elevation={8}
        sx={{
          p: { xs: 3, sm: 5 }, // responsive padding
          borderRadius: 4,
          width: { xs: "95%", sm: "400px", md: "450px" }, // responsive width
          backgroundColor: "rgba(255,255,255,0.95)",
          boxShadow: "0px 4px 25px rgba(0,0,0,0.25)",
        }}
      >
        {/* Only Subheading */}
        <Typography
          variant="h5"
          textAlign="center"
          mb={3}
          sx={{ fontWeight: "bold", color: "#333" }}
        >
          Create your account
        </Typography>

        {/* Registration Form */}
        <Box
          component="form"
          onSubmit={handleRegister}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: { xs: 2, sm: 3 },
          }}
        >
          <TextField
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            fullWidth
            required
          />

          <TextField
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            required
          />

          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            required
          />

          <TextField
            label="Phone Number"
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            fullWidth
            required
          />

          <TextField
            label="Address"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            fullWidth
            required
          />

          {/* Submit Button */}
          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            sx={{
              borderRadius: 2,
              textTransform: "none",
              fontSize: { xs: "0.95rem", sm: "1rem" },
              fontWeight: "bold",
              backgroundColor: "#3b3fa8ff",
              "&:hover": { backgroundColor: "#2e3192" },
            }}
          >
            Register
          </Button>
        </Box>

        {/* Already have account */}
        <Typography textAlign="center" mt={3} variant="body2">
          Already have an account?{" "}
          <Link
            component="button"
            underline="hover"
            sx={{
              color: "#3b3fa8",
              fontWeight: "bold",
              backgroundColor: "transparent",
            }}
            onClick={() => navigate("/")}
          >
            Login here
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Register;
